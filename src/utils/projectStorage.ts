// src/utils/projectStorage.ts

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Default project templates with diverse categories (30 templates)
export const defaultProjectTemplates: ProjectTemplate[] = [
  // === E-Commerce (4 templates) ===
  {
    id: 'proj-1',
    name: 'E-Commerce Platform',
    description: 'Built a multi-channel e-commerce platform with full features: product management, shopping cart, payment processing, reviews, user analytics, and voucher system. Integrated Stripe, PayPal, and Momo payment gateways.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis', 'Docker'],
    category: 'E-Commerce',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-2',
    name: 'Online Marketplace',
    description: 'Developed a marketplace connecting sellers and buyers with auction system, price negotiation, inventory management, shipping logistics, and seller reputation ratings. Integrated AI-powered product recommendations.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'GraphQL'],
    category: 'E-Commerce',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-3',
    name: 'Dropshipping Platform',
    description: 'Built an automated dropshipping platform connecting suppliers with order management, automatic inventory updates, shipping processing, and multi-source order tracking.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    category: 'E-Commerce',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-4',
    name: 'Subscription Box Service',
    description: 'Developed a subscription box service with recurring payment management, product customization, personalized recommendations, and delivery history tracking.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis', 'Docker'],
    category: 'E-Commerce',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Project Management (3 templates) ===
  {
    id: 'proj-5',
    name: 'Task Management Dashboard',
    description: 'Built a team task management dashboard with task creation, assignment, progress tracking, calendar view, Kanban board, reporting, and analytics. Integrated real-time updates with WebSocket and push notifications.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'PostgreSQL', 'Redis'],
    category: 'Project Management',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-6',
    name: 'Agile Project Management',
    description: 'Developed an Agile project management tool with Sprint Planning, Daily Standup, Sprint Review, Retrospective. Features backlog management, burndown charts, and Jira/GitHub integration.',
    technologies: ['React', 'GraphQL', 'Node.js', 'MongoDB', 'WebSocket', 'Docker'],
    category: 'Project Management',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-7',
    name: 'Resource Planning System',
    description: 'Built a resource planning system for workforce management, project allocation, workload tracking, demand forecasting, and resource optimization.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    category: 'Project Management',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Analytics (2 templates) ===
  {
    id: 'proj-8',
    name: 'Social Media Analytics',
    description: 'Built a social media analytics tool collecting and processing data from Facebook, Twitter, Instagram, and TikTok. Dashboard displays engagement metrics, growth trends, and predictive insights.',
    technologies: ['Python', 'React', 'Django', 'PostgreSQL', 'D3.js', 'Redis'],
    category: 'Analytics',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-9',
    name: 'Business Intelligence Dashboard',
    description: 'Developed a comprehensive BI dashboard for enterprise with sales, marketing, finance, and HR data visualization. Features automated reporting and ML-powered predictive analytics.',
    technologies: ['Python', 'React', 'FastAPI', 'PostgreSQL', 'Apache Superset', 'Docker'],
    category: 'Analytics',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Fintech (3 templates) ===
  {
    id: 'proj-10',
    name: 'Mobile Banking App',
    description: 'Developed a secure mobile banking application with balance checking, internal and cross-bank transfers, bill payments, transaction history, real-time notifications, and card management. Implemented biometric authentication.',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'WebSocket', 'Biometrics'],
    category: 'Fintech',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-11',
    name: 'Cryptocurrency Trading Platform',
    description: 'Built a cryptocurrency trading platform with real-time price charts, technical analysis, automated trading bots, portfolio management, and 2FA security. Integrated with multiple exchange APIs.',
    technologies: ['React', 'Node.js', 'WebSocket', 'Redis', 'PostgreSQL', 'Docker'],
    category: 'Fintech',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-12',
    name: 'Digital Wallet System',
    description: 'Developed a digital wallet system with deposit/withdrawal, P2P transfers, QR code payments, transaction history, card management, and banking partner integration.',
    technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    category: 'Fintech',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === AI/ML (3 templates) ===
  {
    id: 'proj-13',
    name: 'AI Chatbot Assistant',
    description: 'Built a multilingual intelligent chatbot using NLP and Deep Learning for automated customer support, order processing, product recommendations, and 24/7 query resolution. Learns from user interactions.',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'WebSocket', 'Docker'],
    category: 'AI/ML',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-14',
    name: 'Image Recognition System',
    description: 'Developed a computer vision and deep learning system for product classification, defect detection, facial recognition, and medical image analysis.',
    technologies: ['Python', 'PyTorch', 'FastAPI', 'React', 'OpenCV', 'Docker'],
    category: 'AI/ML',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-15',
    name: 'Recommendation Engine',
    description: 'Built a smart recommendation system analyzing user behavior with collaborative filtering, content-based filtering, and hybrid recommendation algorithms for personalized product/content suggestions.',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
    category: 'AI/ML',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Healthcare (2 templates) ===
  {
    id: 'proj-16',
    name: 'Healthcare Telemedicine',
    description: 'Developed a telemedicine application with appointment scheduling, video consultations, electronic health record management, e-prescription, insurance billing, and medication reminders.',
    technologies: ['React', 'Node.js', 'MongoDB', 'WebRTC', 'Firebase', 'Docker'],
    category: 'Healthcare',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-17',
    name: 'Hospital Management System',
    description: 'Built a comprehensive hospital management system with patient management, clinic scheduling, EHR, insurance billing, medication management, and medical reporting. Integrated with medical devices.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    category: 'Healthcare',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Education (3 templates) ===
  {
    id: 'proj-18',
    name: 'EdTech Learning Platform',
    description: 'Built an online learning platform with diverse courses, high-quality video lectures, interactive assignments, discussion forums, completion certificates, and automated online exam grading.',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Stripe', 'Video Streaming'],
    category: 'Education',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-19',
    name: 'Online Exam Proctoring',
    description: 'Developed an AI-powered online exam proctoring system with cheating detection, facial recognition, behavior analysis, browser lockdown, random question generation, and automated grading.',
    technologies: ['React', 'Python', 'FastAPI', 'WebSocket', 'OpenCV', 'Docker'],
    category: 'Education',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-20',
    name: 'Student Management System',
    description: 'Built a comprehensive student management system with profile management, grade tracking, class scheduling, academic reporting, parent-teacher communication, and tuition management.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    category: 'Education',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Food Tech (3 templates) ===
  {
    id: 'proj-21',
    name: 'Food Delivery App',
    description: 'Built a food delivery application with real-time order tracking, restaurant ratings, multi-payment options, order management, and smart promotion system.',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API', 'Firebase', 'Stripe'],
    category: 'Food Tech',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-22',
    name: 'Restaurant Management System',
    description: 'Developed a comprehensive restaurant management system with table management, online reservations, menu ordering, inventory tracking, revenue reporting, staff management, and delivery integration.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSocket', 'Docker', 'GraphQL'],
    category: 'Food Tech',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-23',
    name: 'Recipe Sharing Platform',
    description: 'Built a recipe sharing platform with recipe posting, ingredient-based search, ratings, favorite recipes, and meal planning features.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Elasticsearch', 'Redis', 'Docker'],
    category: 'Food Tech',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Real Estate (2 templates) ===
  {
    id: 'proj-24',
    name: 'Real Estate Marketplace',
    description: 'Built a real estate marketplace with advanced search, 3D virtual tours, property viewing scheduling, financial consultation, smart contracts, and blockchain integration for transactions.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'GraphQL', 'Three.js'],
    category: 'Real Estate',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-25',
    name: 'Property Management System',
    description: 'Developed a property management system with building and unit management, tenant management, lease contracts, maintenance tracking, rent collection, and financial reporting with IoT integration.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'GraphQL'],
    category: 'Real Estate',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Travel & Tourism (2 templates) ===
  {
    id: 'proj-26',
    name: 'Travel Booking Platform',
    description: 'Built a travel booking platform with flight, hotel, and tour package search and comparison. Features map integration, reviews, itinerary suggestions, and secure payment.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Google Maps API', 'Stripe', 'Redis'],
    category: 'Travel',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-27',
    name: 'Tourist Guide App',
    description: 'Developed a smart tourist guide application with personalized location recommendations, AR tours, ticket booking, reviews, experience sharing, and local guide connections.',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'AR', 'Firebase', 'Google Maps API'],
    category: 'Travel',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Entertainment (3 templates) ===
  {
    id: 'proj-28',
    name: 'Streaming Media Platform',
    description: 'Built a streaming media platform with AI-powered content recommendations, watch history, playlist creation, sharing, and commenting. Integrated subscription and ad monetization.',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'FFmpeg', 'Redis'],
    category: 'Entertainment',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-29',
    name: 'Gaming Community Platform',
    description: 'Built a gaming community platform with forums, real-time chat, video/gameplay sharing, tournament organization, ranking systems, and gamer statistics tracking.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSocket', 'Redis', 'Docker'],
    category: 'Entertainment',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'proj-30',
    name: 'Event Management Platform',
    description: 'Developed an event management platform with event creation, registration, ticket sales, check-in, guest management, livestreaming, and post-event reporting.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'WebSocket', 'Docker'],
    category: 'Entertainment',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  }
];

// Project Storage using localStorage instead of IndexedDB
export class ProjectStorage {
  private storageKey = 'cv_project_templates';

  // Initialize - load default data if none exists
  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultProjectTemplates));
      }
    } catch (error) {
      console.error('Error initializing storage:', error);
    }
  }

  // Get all templates
  async getAllTemplates(): Promise<ProjectTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultProjectTemplates;
    } catch (error) {
      console.error('Error getting templates:', error);
      return defaultProjectTemplates;
    }
  }

  // Get recently used templates
  async getRecentTemplates(limit: number = 5): Promise<ProjectTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  // Get most popular templates
  async getPopularTemplates(limit: number = 5): Promise<ProjectTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  }

  // Get templates by category
  async getByCategory(category: string): Promise<ProjectTemplate[]> {
    const all = await this.getAllTemplates();
    return all.filter(t => t.category === category);
  }

  // Save a template
  async saveTemplate(template: ProjectTemplate): Promise<void> {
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
      console.error('Error saving template:', error);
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
      console.error('Error incrementing usage:', error);
    }
  }

  // Delete a template
  async deleteTemplate(id: string): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const filtered = all.filter(t => t.id !== id);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting template:', error);
    }
  }

  // Search templates
  async searchTemplates(keyword: string): Promise<ProjectTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.name.toLowerCase().includes(lowerKeyword) ||
      t.description.toLowerCase().includes(lowerKeyword) ||
      t.technologies.some(tech => tech.toLowerCase().includes(lowerKeyword)) ||
      t.category.toLowerCase().includes(lowerKeyword)
    );
  }

  // Get all categories
  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const categories = new Set(all.map(t => t.category));
    return Array.from(categories);
  }
}
