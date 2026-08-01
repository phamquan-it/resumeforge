// src/utils/educationEffectListener.ts

import type { Education } from "../../types";
import { defaultEducationTemplates } from "../educationStorage";

export interface EducationEffectConfig {
  enabled: boolean;
  maxItems: number;
  randomSelection: boolean;
}

export class EducationEffectListener {
  private static instance: EducationEffectListener;
  private config: EducationEffectConfig = {
    enabled: true,
    maxItems: 2,
    randomSelection: true,
  };

  static getInstance(): EducationEffectListener {
    if (!EducationEffectListener.instance) {
      EducationEffectListener.instance = new EducationEffectListener();
    }
    return EducationEffectListener.instance;
  }

  setConfig(config: Partial<EducationEffectConfig>) {
    this.config = { ...this.config, ...config };
  }

  // Lấy education mẫu từ storage
  getEducationTemplates(): Education[] {
    const templates = defaultEducationTemplates;
    
    // Nếu randomSelection, chọn ngẫu nhiên
    if (this.config.randomSelection) {
      const shuffled = [...templates].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, this.config.maxItems).map(template => ({
        id: `edu-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        institution: template.institution,
        degree: template.degree,
        field: template.field,
        startDate: template.startDate,
        endDate: template.endDate,
        description: template.description || '',
      }));
    }

    // Lấy các mẫu phổ biến nhất
    return templates
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, this.config.maxItems)
      .map(template => ({
        id: `edu-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        institution: template.institution,
        degree: template.degree,
        field: template.field,
        startDate: template.startDate,
        endDate: template.endDate,
        description: template.description || '',
      }));
  }

  // Lấy education theo job (dựa trên công nghệ liên quan)
  getEducationByJob(jobId: string): Education[] {
    const templates = defaultEducationTemplates;
    
    // Map job với ngành học phù hợp
    const jobEducationMap: Record<string, string[]> = {
      'frontend': ['Công nghệ thông tin', 'Khoa học máy tính'],
      'backend': ['Công nghệ thông tin', 'Khoa học máy tính', 'Hệ thống thông tin'],
      'fullstack': ['Công nghệ thông tin', 'Kỹ thuật phần mềm'],
      'devops': ['Công nghệ thông tin', 'Hệ thống thông tin', 'Mạng máy tính'],
      'mobile': ['Công nghệ thông tin', 'Khoa học máy tính'],
      'data': ['Khoa học dữ liệu', 'Thống kê', 'Công nghệ thông tin'],
      'ai-engineer': ['Trí tuệ nhân tạo', 'Khoa học máy tính', 'Khoa học dữ liệu'],
      'product': ['Quản trị kinh doanh', 'Công nghệ thông tin', 'Kinh tế'],
    };

    const relevantFields = jobEducationMap[jobId] || ['Công nghệ thông tin'];
    
    // Lọc templates theo ngành học phù hợp
    const filtered = templates.filter(t => 
      relevantFields.some(field => t.field.includes(field))
    );

    // Nếu không có kết quả, lấy tất cả
    const selected = filtered.length > 0 ? filtered : templates;

    return selected
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, this.config.maxItems)
      .map(template => ({
        id: `edu-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        institution: template.institution,
        degree: template.degree,
        field: template.field,
        startDate: template.startDate,
        endDate: template.endDate,
        description: template.description || '',
      }));
  }

  // Kiểm tra có nên thêm education không
  shouldAddEducation(
    currentEducations: Education[],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _jobId?: string
  ): boolean {
    if (!this.config.enabled) return false;
    if (currentEducations.length > 0) return false;
    return true;
  }

  // Lấy education phù hợp
  getEducation(currentEducations: Education[], jobId?: string): Education[] {
    if (!this.shouldAddEducation(currentEducations, jobId)) {
      return [];
    }

    if (jobId) {
      return this.getEducationByJob(jobId);
    }

    return this.getEducationTemplates();
  }
}
