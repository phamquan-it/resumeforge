// src/hooks/useATSCheck.ts
import { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import { analyzeResume } from '@pranavraut033/ats-checker';

interface ATSCheckResult {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
  breakdown: {
    skills: number;
    experience: number;
    keywords: number;
    education: number;
  };
}

export const useATSCheck = () => {
  const cvData = useAppSelector((state) => state.cv.data);
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<ATSCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkATS = async (jobDescription: string): Promise<ATSCheckResult | null> => {
    if (!cvData.personalInfo.fullName) {
      setError('Vui lòng nhập thông tin cá nhân trước!');
      return null;
    }

    if (!jobDescription || jobDescription.trim().length < 10) {
      setError('Vui lòng nhập mô tả công việc (tối thiểu 10 ký tự)!');
      return null;
    }

    setIsChecking(true);
    setError(null);

    try {
      // Xây dựng resume text từ CV data
      const resumeText = `
        Name: ${cvData.personalInfo.fullName}
        Title: ${cvData.personalInfo.title}
        Email: ${cvData.personalInfo.email}
        Phone: ${cvData.personalInfo.phone}
        Address: ${cvData.personalInfo.address}
        
        Summary: ${cvData.summary}
        Objective: ${cvData.objective}
        
        Skills: ${cvData.skills.map(s => s.name).join(', ')}
        
        Experience: ${cvData.experience.map(exp => 
          `${exp.position} at ${exp.company}\n${exp.description}`
        ).join('\n')}
        
        Education: ${cvData.education.map(edu => 
          `${edu.degree} in ${edu.field} at ${edu.institution}`
        ).join('\n')}
        
        Certifications: ${cvData.certifications.map(cert =>
          `${cert.name} (${cert.issuer})`
        ).join(', ')}

        Awards: ${cvData.awards.map(award =>
          `${award.name} (${award.organizer})`
        ).join(', ')}

        Languages: ${cvData.languages.map(lang =>
          `${lang.name} (${lang.level})`
        ).join(', ')}
        
        Projects: ${cvData.projects.map(proj => 
          `${proj.name}: ${proj.description}`
        ).join('\n')}
      `;

      // Phân tích CV với Job Description
      const analysis = await analyzeResume({
        resumeText: resumeText,
        jobDescription: jobDescription,
        config: {
          referenceDate: new Date().toISOString().split('T')[0],
        },
      });

      const result: ATSCheckResult = {
        score: analysis.score || 0,
        matchedSkills: analysis.matchedSkills || [],
        missingSkills: analysis.missingSkills || [],
        suggestions: analysis.suggestions || [],
        breakdown: {
          skills: analysis.breakdown?.skills || 0,
          experience: analysis.breakdown?.experience || 0,
          keywords: analysis.breakdown?.keywords || 0,
          education: analysis.breakdown?.education || 0,
        },
      };

      setResult(result);
      return result;
    } catch (err) {
      console.error('ATS Check error:', err);
      setError('Có lỗi xảy ra khi phân tích CV. Vui lòng thử lại!');
      return null;
    } finally {
      setIsChecking(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return {
    checkATS,
    isChecking,
    result,
    error,
    reset,
    score: result?.score || 0,
    matchedSkills: result?.matchedSkills || [],
    missingSkills: result?.missingSkills || [],
    suggestions: result?.suggestions || [],
    breakdown: result?.breakdown || { skills: 0, experience: 0, keywords: 0, education: 0 },
  };
};
