// src/hooks/useProjectEffect.ts
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { ProjectEffectListener, type ProjectMatch } from '../utils/listeners/projectEffectListener';
import type { Project } from '../types';
import { addProjectWithData } from '../store/slices/cvSlice';

interface UseProjectEffectReturn {
  matches: ProjectMatch[];
  suggestions: ProjectMatch[];
  addedProjects: Project[];
  isAnalyzing: boolean;
  analyze: () => void;
  autoAddProjects: () => void;
  getSuggestedSkills: () => string[];
  hasSuggestions: boolean;
  matchCount: number;
}

export const useProjectEffect = (): UseProjectEffectReturn => {
  const dispatch = useAppDispatch();
  const skills = useAppSelector((state) => state.cv.data.skills);
  const projects = useAppSelector((state) => state.cv.data.projects);
  const [matches, setMatches] = useState<ProjectMatch[]>([]);
  const [suggestions, setSuggestions] = useState<ProjectMatch[]>([]);
  const [addedProjects, setAddedProjects] = useState<Project[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const listener = ProjectEffectListener.getInstance();

  const analyze = () => {
    setIsAnalyzing(true);
    
    const result = listener.analyzeSkillsAndProjects(skills, projects);
    setMatches(result.matches);
    setSuggestions(result.suggestions);
    setAddedProjects(result.addedProjects);
    
    setIsAnalyzing(false);
    
    return result;
  };

  const autoAddProjects = () => {
    const projectsToAdd = listener.getProjectsToAdd(skills, projects);
    projectsToAdd.forEach(project => {
      dispatch(addProjectWithData(project));
      // Cập nhật project vừa thêm với dữ liệu từ template
    });
    setAddedProjects(projectsToAdd);
    return projectsToAdd;
  };

  const getSuggestedSkills = () => {
    return listener.getSuggestedSkills(skills);
  };

  // Tự động phân tích và thêm project khi skills thay đổi
  useEffect(() => {
    if (skills.length > 0) {
      analyze();
      
      // Tự động thêm project nếu cấu hình cho phép
      if (listener['config'].autoAddOnSkillChange) {
        autoAddProjects();
      }
    }
  }, [skills]);

  return {
    matches,
    suggestions,
    addedProjects,
    isAnalyzing,
    analyze,
    autoAddProjects,
    getSuggestedSkills,
    hasSuggestions: suggestions.length > 0,
    matchCount: matches.length,
  };
};
