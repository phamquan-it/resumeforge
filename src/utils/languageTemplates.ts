// src/utils/languageTemplates.ts

export interface LanguageTemplate {
  id: string;
  name: string;
  nativeName: string;
  level: 'Sơ cấp' | 'Trung cấp' | 'Cao cấp' | 'Thành thạo' | 'Bản ngữ';
  levelEn: 'Beginner' | 'Intermediate' | 'Advanced' | 'Fluent' | 'Native';
  certificate?: string;
  score?: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu ngôn ngữ có sẵn
export const defaultLanguageTemplates: LanguageTemplate[] = [
  // === Tiếng Anh ===
  {
    id: 'lang-1',
    name: 'Tiếng Anh',
    nativeName: 'English',
    level: 'Thành thạo',
    levelEn: 'Fluent',
    certificate: 'IELTS 8.0',
    score: '8.0',
    category: 'English',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-2',
    name: 'Tiếng Anh',
    nativeName: 'English',
    level: 'Cao cấp',
    levelEn: 'Advanced',
    certificate: 'TOEIC 950',
    score: '950',
    category: 'English',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-3',
    name: 'Tiếng Anh',
    nativeName: 'English',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'IELTS 5.5',
    score: '5.5',
    category: 'English',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Trung ===
  {
    id: 'lang-4',
    name: 'Tiếng Trung',
    nativeName: 'Chinese',
    level: 'Cao cấp',
    levelEn: 'Advanced',
    certificate: 'HSK 5',
    score: '5',
    category: 'Chinese',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-5',
    name: 'Tiếng Trung',
    nativeName: 'Chinese',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'HSK 3',
    score: '3',
    category: 'Chinese',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Nhật ===
  {
    id: 'lang-6',
    name: 'Tiếng Nhật',
    nativeName: 'Japanese',
    level: 'Cao cấp',
    levelEn: 'Advanced',
    certificate: 'JLPT N2',
    score: 'N2',
    category: 'Japanese',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-7',
    name: 'Tiếng Nhật',
    nativeName: 'Japanese',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'JLPT N3',
    score: 'N3',
    category: 'Japanese',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Hàn ===
  {
    id: 'lang-8',
    name: 'Tiếng Hàn',
    nativeName: 'Korean',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'TOPIK 4',
    score: '4',
    category: 'Korean',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-9',
    name: 'Tiếng Hàn',
    nativeName: 'Korean',
    level: 'Sơ cấp',
    levelEn: 'Beginner',
    certificate: 'TOPIK 2',
    score: '2',
    category: 'Korean',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Pháp ===
  {
    id: 'lang-10',
    name: 'Tiếng Pháp',
    nativeName: 'French',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'DELF B1',
    score: 'B1',
    category: 'French',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'lang-11',
    name: 'Tiếng Pháp',
    nativeName: 'French',
    level: 'Sơ cấp',
    levelEn: 'Beginner',
    certificate: 'DELF A2',
    score: 'A2',
    category: 'French',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Đức ===
  {
    id: 'lang-12',
    name: 'Tiếng Đức',
    nativeName: 'German',
    level: 'Trung cấp',
    levelEn: 'Intermediate',
    certificate: 'Goethe B1',
    score: 'B1',
    category: 'German',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Tiếng Tây Ban Nha ===
  {
    id: 'lang-13',
    name: 'Tiếng Tây Ban Nha',
    nativeName: 'Spanish',
    level: 'Sơ cấp',
    levelEn: 'Beginner',
    certificate: 'DELE A2',
    score: 'A2',
    category: 'Spanish',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  }
];

// Storage Service
export class LanguageStorage {
  private storageKey = 'cv_language_templates';

  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultLanguageTemplates));
      }
    } catch (error) {
      console.error('Error initializing language storage:', error);
    }
  }

  async getAllTemplates(): Promise<LanguageTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultLanguageTemplates;
    } catch (error) {
      console.error('Error getting language templates:', error);
      return defaultLanguageTemplates;
    }
  }

  async getRecentTemplates(limit: number = 5): Promise<LanguageTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  async getPopularTemplates(limit: number = 5): Promise<LanguageTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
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
      console.error('Error incrementing language usage:', error);
    }
  }

  async searchTemplates(keyword: string): Promise<LanguageTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.name.toLowerCase().includes(lowerKeyword) ||
      t.nativeName.toLowerCase().includes(lowerKeyword) ||
      t.certificate?.toLowerCase().includes(lowerKeyword) ||
      t.category.toLowerCase().includes(lowerKeyword)
    );
  }

  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const categories = new Set(all.map(t => t.category));
    return Array.from(categories);
  }
}
