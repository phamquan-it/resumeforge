// src/utils/personalInfoStorage.ts

export interface PersonalInfoTemplate {
  id: string;
  fullName: string;
  title: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  linkedin?: string;
  github?: string;
  birthdate?: string;
  gender?: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu thông tin cá nhân có sẵn
export const defaultPersonalInfoTemplates: PersonalInfoTemplate[] = [
  // === IT/Developer ===
  {
    id: 'pi-1',
    fullName: 'Nguyen Van A',
    title: 'Senior Full Stack Developer',
    email: 'nguyenvana@email.com',
    phone: '+84 123 456 789',
    address: 'Hanoi, Vietnam',
    website: 'https://nguyenvana.dev',
    linkedin: 'https://linkedin.com/in/nguyenvana',
    github: 'https://github.com/nguyenvana',
    birthdate: '1995-06-15',
    gender: 'Nam',
    category: 'IT/Developer',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-2',
    fullName: 'Tran Thi B',
    title: 'Frontend Developer',
    email: 'tranthib@email.com',
    phone: '+84 987 654 321',
    address: 'Da Nang, Vietnam',
    website: 'https://tranthib.dev',
    linkedin: 'https://linkedin.com/in/tranthib',
    github: 'https://github.com/tranthib',
    birthdate: '1997-11-02',
    gender: 'Nữ',
    category: 'IT/Developer',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-3',
    fullName: 'Le Van C',
    title: 'Backend Developer',
    email: 'levanc@email.com',
    phone: '+84 888 999 777',
    address: 'Ho Chi Minh, Vietnam',
    website: 'https://levanc.dev',
    linkedin: 'https://linkedin.com/in/levanc',
    github: 'https://github.com/levanc',
    category: 'IT/Developer',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-4',
    fullName: 'Pham Thi D',
    title: 'DevOps Engineer',
    email: 'phamthid@email.com',
    phone: '+84 909 888 777',
    address: 'Hanoi, Vietnam',
    website: 'https://phamthid.dev',
    linkedin: 'https://linkedin.com/in/phamthid',
    github: 'https://github.com/phamthid',
    category: 'IT/Developer',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-5',
    fullName: 'Hoang Van E',
    title: 'Mobile Developer',
    email: 'hoangvane@email.com',
    phone: '+84 912 345 678',
    address: 'Da Nang, Vietnam',
    website: 'https://hoangvane.dev',
    linkedin: 'https://linkedin.com/in/hoangvane',
    github: 'https://github.com/hoangvane',
    category: 'IT/Developer',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Designer ===
  {
    id: 'pi-6',
    fullName: 'Nguyen Thi F',
    title: 'UI/UX Designer',
    email: 'nguyenthif@email.com',
    phone: '+84 987 654 321',
    address: 'Ho Chi Minh, Vietnam',
    website: 'https://nguyenthif.design',
    linkedin: 'https://linkedin.com/in/nguyenthif',
    github: 'https://github.com/nguyenthif',
    category: 'Designer',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-7',
    fullName: 'Tran Van G',
    title: 'Product Designer',
    email: 'tranvang@email.com',
    phone: '+84 908 777 666',
    address: 'Hanoi, Vietnam',
    website: 'https://tranvang.design',
    linkedin: 'https://linkedin.com/in/tranvang',
    github: 'https://github.com/tranvang',
    category: 'Designer',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Manager ===
  {
    id: 'pi-8',
    fullName: 'Le Thi H',
    title: 'Project Manager',
    email: 'lethih@email.com',
    phone: '+84 909 555 444',
    address: 'Hanoi, Vietnam',
    website: 'https://lethih.dev',
    linkedin: 'https://linkedin.com/in/lethih',
    github: 'https://github.com/lethih',
    category: 'Manager',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-9',
    fullName: 'Pham Van I',
    title: 'Product Manager',
    email: 'phamvani@email.com',
    phone: '+84 988 777 666',
    address: 'Ho Chi Minh, Vietnam',
    website: 'https://phamvani.dev',
    linkedin: 'https://linkedin.com/in/phamvani',
    github: 'https://github.com/phamvani',
    category: 'Manager',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Data ===
  {
    id: 'pi-10',
    fullName: 'Nguyen Van J',
    title: 'Data Scientist',
    email: 'nguyenvanj@email.com',
    phone: '+84 912 345 678',
    address: 'Hanoi, Vietnam',
    website: 'https://nguyenvanj.dev',
    linkedin: 'https://linkedin.com/in/nguyenvanj',
    github: 'https://github.com/nguyenvanj',
    category: 'Data',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'pi-11',
    fullName: 'Tran Thi K',
    title: 'Data Analyst',
    email: 'tranthik@email.com',
    phone: '+84 987 654 321',
    address: 'Da Nang, Vietnam',
    website: 'https://tranthik.dev',
    linkedin: 'https://linkedin.com/in/tranthik',
    github: 'https://github.com/tranthik',
    category: 'Data',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Marketing ===
  {
    id: 'pi-12',
    fullName: 'Le Van L',
    title: 'Digital Marketing Manager',
    email: 'levanl@email.com',
    phone: '+84 908 777 666',
    address: 'Ho Chi Minh, Vietnam',
    website: 'https://levanl.dev',
    linkedin: 'https://linkedin.com/in/levanl',
    github: 'https://github.com/levanl',
    category: 'Marketing',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  }
];

// Storage Service sử dụng localStorage
export class PersonalInfoStorage {
  private storageKey = 'cv_personal_info_templates';

  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultPersonalInfoTemplates));
      }
    } catch (error) {
      console.error('Error initializing personal info storage:', error);
    }
  }

  async getAllTemplates(): Promise<PersonalInfoTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultPersonalInfoTemplates;
    } catch (error) {
      console.error('Error getting personal info templates:', error);
      return defaultPersonalInfoTemplates;
    }
  }

  async getRecentTemplates(limit: number = 5): Promise<PersonalInfoTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  async getPopularTemplates(limit: number = 5): Promise<PersonalInfoTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  }

  async getByCategory(category: string): Promise<PersonalInfoTemplate[]> {
    const all = await this.getAllTemplates();
    return all.filter(t => t.category === category);
  }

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
      console.error('Error incrementing personal info usage:', error);
    }
  }

  async searchTemplates(keyword: string): Promise<PersonalInfoTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.fullName.toLowerCase().includes(lowerKeyword) ||
      t.title.toLowerCase().includes(lowerKeyword) ||
      t.email.toLowerCase().includes(lowerKeyword) ||
      t.address.toLowerCase().includes(lowerKeyword) ||
      t.category.toLowerCase().includes(lowerKeyword)
    );
  }

  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const categories = new Set(all.map(t => t.category));
    return Array.from(categories);
  }
}
