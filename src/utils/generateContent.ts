import jobProfiles from "../data/jobProfiles";
import { objectiveTemplates } from "../data/objectiveTemplates";
import { skillTemplates } from "../data/skillTemplates";
import { summaryTemplates } from "../data/summaryTemplates";

// ==================== CONTENT GENERATOR ====================
export const generateContent = (jobId: string) => {
  const job = jobProfiles.find(j => j.id === jobId);
  if (!job) {
    return {
      objective: 'Mong muốn phát triển sự nghiệp trong lĩnh vực công nghệ thông tin, đóng góp và học hỏi trong môi trường chuyên nghiệp.',
      summary: 'Tôi là một nhà phát triển phần mềm có kinh nghiệm, đam mê công nghệ và học hỏi liên tục. Có tinh thần trách nhiệm cao và khả năng làm việc nhóm tốt.',
      skills: ['JavaScript', 'Python', 'Git', 'Teamwork', 'Problem Solving', 'Communication'],
      achievements: []
    };
  }

  const experienceYears = Math.floor(Math.random() * 3) + 2;
  const techList = job.technologies.slice(0, 4).join(', ');
  const projects = Math.floor(Math.random() * 4) + 3;
  const downloads = Math.floor(Math.random() * 49) + 10;
  
  const objectivePool = objectiveTemplates[jobId] || objectiveTemplates.frontend;
  let objective = objectivePool[Math.floor(Math.random() * objectivePool.length)];
  objective = objective.replace(/{tech}/g, techList);

  const summaryPool = summaryTemplates[jobId] || summaryTemplates.frontend;
  let summary = summaryPool[Math.floor(Math.random() * summaryPool.length)];
  summary = summary.replace(/{experience}/g, experienceYears.toString());
  summary = summary.replace(/{tech}/g, techList);
  summary = summary.replace(/{projects}/g, projects.toString());
  summary = summary.replace(/{downloads}/g, downloads.toString());

  const skillPool = skillTemplates[jobId] || skillTemplates.frontend;
  const skillString = skillPool[Math.floor(Math.random() * skillPool.length)];
  const skills = skillString.split(', ').map(s => s.trim());

  return { objective, summary, skills };
};


