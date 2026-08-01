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
      // Xây dựng resume text theo chuẩn section mà lib phân tích: mỗi header nằm RIÊNG một
      // dòng, list được tách dòng. Nếu ghi "Skills: a, b, c" cùng dòng, lib không nhận diện
      // được section -> skills không được tính -> đây chính là lý do "mất nhận skills".
      const blocks: string[] = [
        // Thông tin liên hệ (header "Contact" để lib parse email/phone).
        ['Contact', `${cvData.personalInfo.email}`].filter(Boolean).join('\n'),
        ['SUMMARY', cvData.summary].filter(Boolean).join('\n'),
        ['OBJECTIVE', cvData.objective].filter(Boolean).join('\n'),
        ['SKILLS', ...cvData.skills.map(s => s.name).filter(Boolean)].join('\n'),
        [
          'EXPERIENCE',
          ...cvData.experience.map((exp) =>
            [`${exp.position} at ${exp.company}`, exp.description].filter(Boolean).join('\n')
          ),
        ].join('\n'),
        [
          'EDUCATION',
          ...cvData.education.map((edu) =>
            `${edu.degree} in ${edu.field} at ${edu.institution}`
          ),
        ].join('\n'),
        [
          'PROJECTS',
          ...cvData.projects.map((proj) => `${proj.name}: ${proj.description}`),
        ].join('\n'),
        [
          'CERTIFICATIONS',
          ...cvData.certifications.map((cert) => `${cert.name} (${cert.issuer})`),
        ].join('\n'),
        ['AWARDS', ...cvData.awards.map((award) => `${award.name} (${award.organizer})`)].join('\n'),
        [
          'LANGUAGES',
          ...cvData.languages.map((lang) => `${lang.name} (${lang.level})`),
        ].join('\n'),
      ];
      const resumeText = blocks.filter(Boolean).join('\n\n');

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
