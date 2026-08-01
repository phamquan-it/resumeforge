export interface EducationTemplate {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu học vấn có sẵn
export const defaultEducationTemplates: EducationTemplate[] = [
  // === Công nghệ thông tin ===
  {
    id: 'edu-1',
    institution: 'Đại học Bách Khoa Hà Nội',
    degree: 'Kỹ sư',
    field: 'Công nghệ thông tin',
    startDate: '2018-09-01',
    endDate: '2023-06-30',
    description: 'Chuyên ngành Kỹ thuật phần mềm. Tốt nghiệp loại Giỏi với điểm trung bình 3.5/4.0. Đồ án tốt nghiệp: "Xây dựng hệ thống quản lý bán hàng đa kênh".',
    category: 'Công nghệ thông tin',
    usageCount: 5,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'edu-2',
    institution: 'Đại học Khoa học Tự nhiên - ĐHQG Hà Nội',
    degree: 'Cử nhân',
    field: 'Khoa học máy tính',
    startDate: '2019-09-01',
    endDate: '2024-06-30',
    description: 'Chuyên ngành Trí tuệ nhân tạo. Tốt nghiệp loại Xuất sắc. Nghiên cứu về Deep Learning và Xử lý ngôn ngữ tự nhiên.',
    category: 'Công nghệ thông tin',
    usageCount: 4,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'edu-3',
    institution: 'Đại học FPT',
    degree: 'Cử nhân',
    field: 'Kỹ thuật phần mềm',
    startDate: '2020-09-01',
    endDate: '2024-06-30',
    description: 'Chương trình đào tạo theo mô hình OJT (On-the-Job Training). Thực tập tại các công ty công nghệ hàng đầu.',
    category: 'Công nghệ thông tin',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'edu-4',
    institution: 'Đại học Công nghệ - ĐHQG Hà Nội',
    degree: 'Thạc sĩ',
    field: 'Khoa học máy tính',
    startDate: '2022-09-01',
    endDate: '2024-12-31',
    description: 'Chuyên ngành Hệ thống thông tin. Nghiên cứu về Big Data và Cloud Computing.',
    category: 'Công nghệ thông tin',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Kinh tế - Quản trị ===
  {
    id: 'edu-5',
    institution: 'Đại học Ngoại thương',
    degree: 'Cử nhân',
    field: 'Quản trị kinh doanh',
    startDate: '2017-09-01',
    endDate: '2021-06-30',
    description: 'Chuyên ngành Quản trị marketing. Tốt nghiệp loại Giỏi. Đồ án: "Xây dựng chiến lược marketing số cho doanh nghiệp startup".',
    category: 'Kinh tế',
    usageCount: 3,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'edu-6',
    institution: 'Đại học Kinh tế Quốc dân',
    degree: 'Thạc sĩ',
    field: 'Quản trị chiến lược',
    startDate: '2021-09-01',
    endDate: '2023-12-31',
    description: 'Chuyên ngành Quản trị chiến lược. Luận văn: "Chiến lược chuyển đổi số cho doanh nghiệp vừa và nhỏ".',
    category: 'Kinh tế',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Ngoại ngữ ===
  {
    id: 'edu-7',
    institution: 'Đại học Hà Nội',
    degree: 'Cử nhân',
    field: 'Ngôn ngữ Anh',
    startDate: '2018-09-01',
    endDate: '2022-06-30',
    description: 'Chuyên ngành Tiếng Anh thương mại. Tốt nghiệp loại Giỏi. IELTS 8.0. TOEIC 950.',
    category: 'Ngoại ngữ',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Kỹ thuật ===
  {
    id: 'edu-8',
    institution: 'Đại học Xây dựng Hà Nội',
    degree: 'Kỹ sư',
    field: 'Kiến trúc - Xây dựng',
    startDate: '2016-09-01',
    endDate: '2021-06-30',
    description: 'Chuyên ngành Kiến trúc. Tốt nghiệp loại Khá. Đồ án: "Thiết kế không gian xanh đô thị".',
    category: 'Kỹ thuật',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },
  {
    id: 'edu-9',
    institution: 'Đại học Mỏ - Địa chất',
    degree: 'Kỹ sư',
    field: 'Kỹ thuật môi trường',
    startDate: '2017-09-01',
    endDate: '2022-06-30',
    description: 'Chuyên ngành Quản lý môi trường. Tốt nghiệp loại Giỏi. Nghiên cứu về xử lý nước thải công nghiệp.',
    category: 'Kỹ thuật',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Y tế ===
  {
    id: 'edu-10',
    institution: 'Đại học Y Hà Nội',
    degree: 'Bác sĩ',
    field: 'Y đa khoa',
    startDate: '2015-09-01',
    endDate: '2021-06-30',
    description: 'Chuyên ngành Y đa khoa. Tốt nghiệp loại Giỏi. Thực tập tại Bệnh viện Bạch Mai.',
    category: 'Y tế',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  },

  // === Thiết kế ===
  {
    id: 'edu-11',
    institution: 'Đại học Kiến trúc Hà Nội',
    degree: 'Cử nhân',
    field: 'Thiết kế đồ họa',
    startDate: '2019-09-01',
    endDate: '2023-06-30',
    description: 'Chuyên ngành Thiết kế số. Tốt nghiệp loại Giỏi. Chuyên về UI/UX Design và Motion Graphics.',
    category: 'Thiết kế',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Tài chính - Ngân hàng ===
  {
    id: 'edu-12',
    institution: 'Học viện Ngân hàng',
    degree: 'Cử nhân',
    field: 'Tài chính - Ngân hàng',
    startDate: '2018-09-01',
    endDate: '2022-06-30',
    description: 'Chuyên ngành Tài chính doanh nghiệp. Tốt nghiệp loại Giỏi. Chứng chỉ CFA Level 1.',
    category: 'Tài chính',
    usageCount: 2,
    lastUsed: new Date().toISOString()
  },

  // === Truyền thông ===
  {
    id: 'edu-13',
    institution: 'Học viện Báo chí và Tuyên truyền',
    degree: 'Cử nhân',
    field: 'Báo chí - Truyền thông',
    startDate: '2018-09-01',
    endDate: '2022-06-30',
    description: 'Chuyên ngành Báo chí đa phương tiện. Tốt nghiệp loại Giỏi. Phóng viên cho các báo sinh viên.',
    category: 'Truyền thông',
    usageCount: 1,
    lastUsed: new Date().toISOString()
  }
];

// Storage Service sử dụng localStorage
export class EducationStorage {
  private storageKey = 'cv_education_templates';

  // Khởi tạo - load dữ liệu mặc định nếu chưa có
  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultEducationTemplates));
      }
    } catch (error) {
      console.error('Error initializing education storage:', error);
    }
  }

  // Lấy tất cả templates
  async getAllTemplates(): Promise<EducationTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        return JSON.parse(data);
      }
      return defaultEducationTemplates;
    } catch (error) {
      console.error('Error getting education templates:', error);
      return defaultEducationTemplates;
    }
  }

  // Lấy templates gần đây
  async getRecentTemplates(limit: number = 5): Promise<EducationTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime())
      .slice(0, limit);
  }

  // Lấy templates phổ biến
  async getPopularTemplates(limit: number = 5): Promise<EducationTemplate[]> {
    const all = await this.getAllTemplates();
    return all
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);
  }

  // Lấy templates theo danh mục
  async getByCategory(category: string): Promise<EducationTemplate[]> {
    const all = await this.getAllTemplates();
    return all.filter(t => t.category === category);
  }

  // Lưu template
  async saveTemplate(template: EducationTemplate): Promise<void> {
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
      console.error('Error saving education template:', error);
    }
  }

  // Tăng số lần sử dụng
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
      console.error('Error incrementing education usage:', error);
    }
  }

  // Xóa template
  async deleteTemplate(id: string): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const filtered = all.filter(t => t.id !== id);
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    } catch (error) {
      console.error('Error deleting education template:', error);
    }
  }

  // Tìm kiếm templates
  async searchTemplates(keyword: string): Promise<EducationTemplate[]> {
    const all = await this.getAllTemplates();
    const lowerKeyword = keyword.toLowerCase();
    return all.filter(t => 
      t.institution.toLowerCase().includes(lowerKeyword) ||
      t.degree.toLowerCase().includes(lowerKeyword) ||
      t.field.toLowerCase().includes(lowerKeyword) ||
      t.description?.toLowerCase().includes(lowerKeyword) ||
      t.category.toLowerCase().includes(lowerKeyword)
    );
  }

  // Lấy danh sách danh mục
  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const categories = new Set(all.map(t => t.category));
    return Array.from(categories);
  }

  // Lấy danh sách bằng cấp
  async getDegrees(): Promise<string[]> {
    const all = await this.getAllTemplates();
    const degrees = new Set(all.map(t => t.degree));
    return Array.from(degrees);
  }
}
