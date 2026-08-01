// src/utils/experienceStorage.ts

export interface ExperienceTemplate {
  id: string;
  company: string;
  position: string;
  description: string;
  technologies: string[];
  industry: string;
  usageCount: number;
  lastUsed: string;
}

// Default experience templates
export const defaultExperienceTemplates: ExperienceTemplate[] = [
  {
    id: 'exp-1',
    company: 'TechCorp',
    position: 'Frontend Developer',
    description: 'Developed and maintained web applications using React, TypeScript, and Redux. Optimized performance and user experience across multiple projects.',
    technologies: ['React', 'TypeScript', 'Redux', 'Tailwind CSS'],
    industry: 'Information Technology',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-2',
    company: 'DataFlow',
    position: 'Backend Developer',
    description: 'Built microservices architecture using Node.js and Python. Designed and optimized PostgreSQL and MongoDB databases for high-performance data processing.',
    technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker'],
    industry: 'Information Technology',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-3',
    company: 'MobileApp Inc',
    position: 'Mobile Developer',
    description: 'Developed cross-platform mobile applications using React Native and Flutter. Successfully deployed to both App Store and Google Play with high user ratings.',
    technologies: ['React Native', 'Flutter', 'Firebase', 'GraphQL'],
    industry: 'Information Technology',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-4',
    company: 'CloudSolutions',
    position: 'DevOps Engineer',
    description: 'Managed cloud infrastructure on AWS using Terraform and Kubernetes. Implemented CI/CD pipelines with Jenkins and GitLab CI for automated deployments.',
    technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins'],
    industry: 'Information Technology',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-5',
    company: 'E-Commerce Co',
    position: 'Full Stack Developer',
    description: 'Built an e-commerce platform using Next.js, Node.js, and MongoDB. Optimized performance and SEO to increase organic traffic and conversion rates.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Express.js', 'GraphQL'],
    industry: 'E-Commerce',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-6',
    company: 'FinTech Solutions',
    position: 'Senior Backend Developer',
    description: 'Developed high-security financial transaction processing systems using Java Spring Boot and Kafka. Ensured system reliability, data integrity, and low-latency performance.',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Redis'],
    industry: 'Finance',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-7',
    company: 'HealthTech',
    position: 'Frontend Developer',
    description: 'Built a hospital management application using React and TypeScript. Integrated healthcare APIs and ensured full accessibility compliance (WCAG).',
    technologies: ['React', 'TypeScript', 'Redux Toolkit', 'Material-UI'],
    industry: 'Healthcare',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'exp-8',
    company: 'AI Research Lab',
    position: 'AI/ML Engineer',
    description: 'Researched and deployed deep learning models for NLP and Computer Vision applications. Implemented production-grade ML pipelines using PyTorch and TensorFlow.',
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision'],
    industry: 'Artificial Intelligence',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  }
];

// Experience Storage Service using localStorage
export class ExperienceStorage {
  private storageKey = 'cv_experience_templates';

  // Initialize - load default data if none exists
  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultExperienceTemplates));
      }
    } catch (error) {
      console.error('Error initializing experience storage:', error);
    }
  }

  // Get all templates
  async getAllTemplates(): Promise<ExperienceTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultExperienceTemplates;
    } catch (error) {
      console.error('Error getting experience templates:', error);
      return defaultExperienceTemplates;
    }
  }

  // Get recently used templates
  async getRecentTemplates(limit: number = 5): Promise<ExperienceTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  // Get most popular templates
  async getPopularTemplates(limit: number = 5): Promise<ExperienceTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  }

  // Save a template
  async saveTemplate(template: ExperienceTemplate): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const index = all.findIndex(t => t.id === template.id);
      if (index !== -1) {
        all[index] = template;
      } else {
        all.push(template);
      }
      localStorage.setItem(this.storageKey, JSON.stringify(all));
    } catch (error) {
      console.error('Error saving experience template:', error);
    }
  }

  // Increment usage count
  async incrementUsage(id: string): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const template = all.find(t => t.id === id);
      if (template) {
        template.usageCount += 1;
        template.lastUsed = new Date().toISOString();
        localStorage.setItem(this.storageKey, JSON.stringify(all));
      }
    } catch (error) {
      console.error('Error incrementing experience usage:', error);
    }
  }

  // Delete a template
  async deleteTemplate(id: string): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const filtered = all.filter(t => t.id !== id);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting experience template:', error);
    }
  }

  // Search templates
  async searchTemplates(keyword: string): Promise<ExperienceTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.company.toLowerCase().includes(lowerKeyword) ||
      t.position.toLowerCase().includes(lowerKeyword) ||
      t.description.toLowerCase().includes(lowerKeyword) ||
      t.technologies.some(tech => tech.toLowerCase().includes(lowerKeyword)) ||
      t.industry.toLowerCase().includes(lowerKeyword)
    );
  }

  // Get all industries
  async getIndustries(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const industries = new Set(all.map(t => t.industry));
    return Array.from(industries);
  }
}
