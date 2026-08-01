// src/utils/projectEffectListener.ts

import type { Project, Skill } from "../../types";
import { defaultProjectTemplates } from "../projectStorage";

export interface ProjectEffectConfig {
  enabled: boolean;
  maxProjects: number;
  matchThreshold: number; // 0-1, ngưỡng match để tự động thêm
  autoAddOnSkillChange: boolean;
}

export interface ProjectMatch {
  project: Project;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export class ProjectEffectListener {
  private static instance: ProjectEffectListener;
  private config: ProjectEffectConfig = {
    enabled: true,
    maxProjects: 4,
    matchThreshold: 0.4,
    autoAddOnSkillChange: true,
  };

  static getInstance(): ProjectEffectListener {
    if (!ProjectEffectListener.instance) {
      ProjectEffectListener.instance = new ProjectEffectListener();
    }
    return ProjectEffectListener.instance;
  }

  setConfig(config: Partial<ProjectEffectConfig>) {
    this.config = { ...this.config, ...config };
  }

  // Tính điểm match giữa skills và project technologies
  calculateMatchScore(skills: Skill[], projectTechs: string[]): ProjectMatch {
    const skillNames = skills.map(s => s.name.toLowerCase());
    const techNames = projectTechs.map(t => t.toLowerCase());

    const matchedSkills = techNames.filter(tech => 
      skillNames.some(skill => 
        skill.includes(tech) || tech.includes(skill)
      )
    );

    const missingSkills = techNames.filter(tech =>
      !skillNames.some(skill => 
        skill.includes(tech) || tech.includes(skill)
      )
    );

    const matchScore = techNames.length > 0 
      ? matchedSkills.length / techNames.length 
      : 0;

    // Tạo project object từ template
    const template = defaultProjectTemplates.find(t => 
      t.technologies.some(tech => techNames.includes(tech.toLowerCase()))
    );

    return {
      project: {
        id: `proj-auto-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        name: template?.name || 'Dự án tự động',
        description: template?.description || 'Dự án được đề xuất dựa trên kỹ năng của bạn',
        technologies: projectTechs,
        link: template?.link || '',
      },
      matchScore,
      matchedSkills,
      missingSkills,
    };
  }

  // Tìm project phù hợp với skills
  findMatchingProjects(skills: Skill[]): ProjectMatch[] {
    if (!this.config.enabled || skills.length === 0) {
      return [];
    }

    const results: ProjectMatch[] = [];
    const skillNames = skills.map(s => s.name.toLowerCase());

    // Duyệt qua tất cả project templates
    defaultProjectTemplates.forEach(template => {
      const techNames = template.technologies.map(t => t.toLowerCase());
      
      // Tính số skills match
      const matchedSkills = techNames.filter(tech =>
        skillNames.some(skill => 
          skill.includes(tech) || tech.includes(skill)
        )
      );

      const matchScore = techNames.length > 0 
        ? matchedSkills.length / techNames.length 
        : 0;

      // Nếu match score >= threshold, thêm vào kết quả
      if (matchScore >= this.config.matchThreshold) {
        const missingSkills = techNames.filter(tech =>
          !skillNames.some(skill => 
            skill.includes(tech) || tech.includes(skill)
          )
        );

        results.push({
          project: {
            id: `proj-auto-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            name: template.name,
            description: template.description,
            technologies: template.technologies,
            link: template.link || '',
          },
          matchScore,
          matchedSkills: matchedSkills.map(t => 
            skills.find(s => s.name.toLowerCase().includes(t) || t.includes(s.name.toLowerCase()))?.name || t
          ),
          missingSkills: missingSkills,
        });
      }
    });

    // Sắp xếp theo match score giảm dần
    return results
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, this.config.maxProjects);
  }

  // Lấy project đề xuất dựa trên skills
  getSuggestedProjects(skills: Skill[], currentProjects: Project[]): ProjectMatch[] {
    if (!this.config.enabled || skills.length === 0) {
      return [];
    }

    // Lấy tên các project hiện tại để tránh trùng lặp
    const existingProjectNames = new Set(
      currentProjects.map(p => p.name.toLowerCase())
    );

    const matches = this.findMatchingProjects(skills);
    
    // Lọc bỏ project đã có
    return matches.filter(match => 
      !existingProjectNames.has(match.project.name.toLowerCase())
    );
  }

  // Kiểm tra có nên thêm project không
  shouldAddProjects(skills: Skill[], currentProjects: Project[]): boolean {
    if (!this.config.enabled) return false;
    if (!this.config.autoAddOnSkillChange) return false;
    if (skills.length === 0) return false;
    
    // Nếu đã có đủ số lượng project, không thêm nữa
    if (currentProjects.length >= this.config.maxProjects) return false;

    return true;
  }

  // Tự động thêm project dựa trên skills
  getProjectsToAdd(skills: Skill[], currentProjects: Project[]): Project[] {
    if (!this.shouldAddProjects(skills, currentProjects)) {
      return [];
    }

    const suggestions = this.getSuggestedProjects(skills, currentProjects);
    
    // Tính số lượng project cần thêm
    const remainingSlots = this.config.maxProjects - currentProjects.length;
    
    return suggestions
      .slice(0, remainingSlots)
      .map(match => match.project);
  }

  // Phân tích skills và đề xuất project với chi tiết
  analyzeSkillsAndProjects(skills: Skill[], currentProjects: Project[]): {
    matches: ProjectMatch[];
    addedProjects: Project[];
    suggestions: ProjectMatch[];
    summary: {
      totalProjects: number;
      matchedProjects: number;
      averageMatchScore: number;
      missingSkillsCount: number;
    };
  } {
    const matches = this.findMatchingProjects(skills);
    const existingProjectNames = new Set(
      currentProjects.map(p => p.name.toLowerCase())
    );
    
    const suggestions = matches.filter(m => 
      !existingProjectNames.has(m.project.name.toLowerCase())
    );

    const addedProjects = suggestions
      .slice(0, this.config.maxProjects - currentProjects.length)
      .map(m => m.project);

    const summary = {
      totalProjects: matches.length,
      matchedProjects: matches.filter(m => m.matchScore >= 0.6).length,
      averageMatchScore: matches.length > 0 
        ? matches.reduce((sum, m) => sum + m.matchScore, 0) / matches.length 
        : 0,
      missingSkillsCount: matches.reduce((sum, m) => sum + m.missingSkills.length, 0),
    };

    return {
      matches,
      addedProjects,
      suggestions,
      summary,
    };
  }

  // Lấy gợi ý skills cần bổ sung
  getSuggestedSkills(skills: Skill[]): string[] {
    const skillNames = skills.map(s => s.name.toLowerCase());
    const allProjectTechs = new Set<string>();

    defaultProjectTemplates.forEach(template => {
      template.technologies.forEach(tech => {
        allProjectTechs.add(tech.toLowerCase());
      });
    });

    const missingSkills: string[] = [];
    allProjectTechs.forEach(tech => {
      if (!skillNames.some(skill => skill.includes(tech) || tech.includes(skill))) {
        missingSkills.push(tech);
      }
    });

    // Đếm tần suất xuất hiện và sắp xếp
    const skillFrequency: Record<string, number> = {};
    missingSkills.forEach(skill => {
      skillFrequency[skill] = (skillFrequency[skill] || 0) + 1;
    });

    return Object.entries(skillFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([skill]) => skill);
  }
}
