// src/utils/hobbyStorage.ts

export interface HobbyTemplate {
  id: string;
  name: string;
  icon: string;
  description?: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu sở thích có sẵn
export const defaultHobbyTemplates: HobbyTemplate[] = [
  // === Thể thao ===
  {
    id: 'hb-1',
    name: 'Đá bóng',
    icon: '⚽',
    description: 'Tham gia đội bóng công ty, giải đấu phong trào',
    category: 'Thể thao',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-2',
    name: 'Bơi lội',
    icon: '🏊',
    description: 'Bơi 3 lần/tuần để giữ sức khỏe',
    category: 'Thể thao',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-3',
    name: 'Cầu lông',
    icon: '🏸',
    description: 'Chơi cầu lông cùng đồng nghiệp vào cuối tuần',
    category: 'Thể thao',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-4',
    name: 'Chạy bộ',
    icon: '🏃',
    description: 'Chạy bộ 5km mỗi sáng, tham gia các giải marathon',
    category: 'Thể thao',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-5',
    name: 'Bóng rổ',
    icon: '🏀',
    description: 'Chơi bóng rổ cùng nhóm bạn thân cuối tuần',
    category: 'Thể thao',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Nghệ thuật ===
  {
    id: 'hb-6',
    name: 'Vẽ tranh',
    icon: '🎨',
    description: 'Vẽ tranh sơn dầu, màu nước trong thời gian rảnh',
    category: 'Nghệ thuật',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-7',
    name: 'Chụp ảnh',
    icon: '📷',
    description: 'Nhiếp ảnh phong cảnh, chân dung, street photography',
    category: 'Nghệ thuật',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-8',
    name: 'Âm nhạc',
    icon: '🎵',
    description: 'Chơi guitar, keyboard, sáng tác nhạc',
    category: 'Nghệ thuật',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-9',
    name: 'Hát',
    icon: '🎤',
    description: 'Hát karaoke, tham gia các câu lạc bộ âm nhạc',
    category: 'Nghệ thuật',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Đọc sách ===
  {
    id: 'hb-10',
    name: 'Đọc sách',
    icon: '📚',
    description: 'Đọc sách kinh tế, kỹ năng, văn học mỗi tối',
    category: 'Đọc sách',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-11',
    name: 'Viết lách',
    icon: '✍️',
    description: 'Viết blog, truyện ngắn, nhật ký hàng ngày',
    category: 'Đọc sách',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Giải trí ===
  {
    id: 'hb-12',
    name: 'Chơi game',
    icon: '🎮',
    description: 'Chơi game chiến thuật, giải đố để giải trí',
    category: 'Giải trí',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-13',
    name: 'Xem phim',
    icon: '🎬',
    description: 'Xem phim, review phim, phân tích điện ảnh',
    category: 'Giải trí',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },

  // === Du lịch ===
  {
    id: 'hb-14',
    name: 'Du lịch',
    icon: '✈️',
    description: 'Khám phá các vùng đất mới, trải nghiệm văn hóa',
    category: 'Du lịch',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-15',
    name: 'Khám phá ẩm thực',
    icon: '🍜',
    description: 'Tìm hiểu và thưởng thức các món ăn mới',
    category: 'Du lịch',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Kỹ năng ===
  {
    id: 'hb-16',
    name: 'Nấu ăn',
    icon: '🍳',
    description: 'Thử nghiệm công thức mới, nấu ăn cho gia đình',
    category: 'Kỹ năng',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-17',
    name: 'Làm đồ thủ công',
    icon: '🧵',
    description: 'Làm đồ handmade, origami, DIY',
    category: 'Kỹ năng',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Cộng đồng ===
  {
    id: 'hb-18',
    name: 'Tình nguyện',
    icon: '🤝',
    description: 'Tham gia các hoạt động thiện nguyện, giúp đỡ cộng đồng',
    category: 'Cộng đồng',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'hb-19',
    name: 'Mentoring',
    icon: '🧑‍🏫',
    description: 'Hướng dẫn, chia sẻ kinh nghiệm cho người mới',
    category: 'Cộng đồng',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  }
];

// Storage Service sử dụng localStorage
export class HobbyStorage {
  private storageKey = 'cv_hobby_templates';

  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultHobbyTemplates));
      }
    } catch (error) {
      console.error('Error initializing hobby storage:', error);
    }
  }

  async getAllTemplates(): Promise<HobbyTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultHobbyTemplates;
    } catch (error) {
      console.error('Error getting hobby templates:', error);
      return defaultHobbyTemplates;
    }
  }

  async getRecentTemplates(limit: number = 5): Promise<HobbyTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  async getPopularTemplates(limit: number = 5): Promise<HobbyTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  }

  async getByCategory(category: string): Promise<HobbyTemplate[]> {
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
      console.error('Error incrementing hobby usage:', error);
    }
  }

  async searchTemplates(keyword: string): Promise<HobbyTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.name.toLowerCase().includes(lowerKeyword) ||
      t.description?.toLowerCase().includes(lowerKeyword) ||
      t.category.toLowerCase().includes(lowerKeyword)
    );
  }

  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const categories = new Set(all.map(t => t.category));
    return Array.from(categories);
  }
}
