// src/components/awards/AwardSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';

const { Text } = Typography;

export interface AwardTemplate {
  id: string;
  name: string;
  organizer: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu danh hiệu & giải thưởng có sẵn
export const defaultAwardTemplates: AwardTemplate[] = [
  { id: 'award-1', name: 'Nhân viên xuất sắc của năm', organizer: 'Công ty ABC', category: 'Công việc', usageCount: 5, lastUsed: new Date().toISOString() },
  { id: 'award-2', name: 'Sinh viên 5 tốt', organizer: 'Trường Đại học', category: 'Học tập', usageCount: 4, lastUsed: new Date().toISOString() },
  { id: 'award-3', name: 'Giải nhất Olympic Tin học', organizer: 'Bộ Giáo dục', category: 'Học tập', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'award-4', name: 'Top Developer của tháng', organizer: 'Công ty XYZ', category: 'Công việc', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'award-5', name: 'Eagle Award - Giải thưởng sáng tạo', organizer: 'Tập đoàn', category: 'Công việc', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'award-6', name: 'Gương mặt trẻ tiêu biểu', organizer: 'Đoàn Thanh niên', category: 'Xã hội', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'award-7', name: 'Học bổng toàn phần', organizer: 'Quỹ học bổng', category: 'Học tập', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'award-8', name: 'Giải thưởng Khoa học Công nghệ', organizer: 'Bộ KH&CN', category: 'Học tập', usageCount: 1, lastUsed: new Date().toISOString() },
  { id: 'award-9', name: 'Best Speaker - Hội thảo công nghệ', organizer: 'Hội tin học', category: 'Xã hội', usageCount: 1, lastUsed: new Date().toISOString() },
];

// Storage sử dụng localStorage
export class AwardStorage {
  private storageKey = 'cv_award_templates';

  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultAwardTemplates));
      }
    } catch (error) {
      console.error('Error initializing award storage:', error);
    }
  }

  async getAllTemplates(): Promise<AwardTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) return JSON.parse(data);
      return defaultAwardTemplates;
    } catch (error) {
      console.error('Error getting award templates:', error);
      return defaultAwardTemplates;
    }
  }

  async getRecentTemplates(limit: number = 5): Promise<AwardTemplate[]> {
    const all = await this.getAllTemplates();
    return all.sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime()).slice(0, limit);
  }

  async getPopularTemplates(limit: number = 5): Promise<AwardTemplate[]> {
    const all = await this.getAllTemplates();
    return all.sort((a, b) => b.usageCount - a.usageCount).slice(0, limit);
  }

  async incrementUsage(id: string): Promise<void> {
    try {
      const all = await this.getAllTemplates();
      const template = all.find((t) => t.id === id);
      if (template) {
        template.usageCount += 1;
        template.lastUsed = new Date().toISOString();
        localStorage.setItem(this.storageKey, JSON.stringify(all));
      }
    } catch (error) {
      console.error('Error incrementing award usage:', error);
    }
  }

  async searchTemplates(keyword: string): Promise<AwardTemplate[]> {
    const all = await this.getAllTemplates();
    const k = keyword.toLowerCase();
    return all.filter(
      (t) =>
        t.name.toLowerCase().includes(k) ||
        t.organizer.toLowerCase().includes(k) ||
        t.category.toLowerCase().includes(k)
    );
  }

  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    return Array.from(new Set(all.map((t) => t.category)));
  }
}

interface AwardSelectorProps {
  onSelect: (template: AwardTemplate) => void;
  onClose?: () => void;
}

export const AwardSelector: React.FC<AwardSelectorProps> = ({ onSelect }) => {
  const [templates, setTemplates] = useState<AwardTemplate[]>(defaultAwardTemplates);
  const [recent, setRecent] = useState<AwardTemplate[]>([]);
  const [popular, setPopular] = useState<AwardTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new AwardStorage());

  useEffect(() => {
    const initStorage = async () => {
      setLoading(true);
      try {
        await storage.init();
        const [all, rc, pop, cats] = await Promise.all([
          storage.getAllTemplates(),
          storage.getRecentTemplates(5),
          storage.getPopularTemplates(5),
          storage.getCategories(),
        ]);
        setTemplates(all);
        setRecent(rc);
        setPopular(pop);
        setCategories(cats);
      } catch (error) {
        console.error('Error initializing award storage:', error);
        setTemplates(defaultAwardTemplates);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: AwardTemplate) => {
    try {
      await storage.incrementUsage(template.id);
    } catch (error) {
      console.error('Error incrementing usage:', error);
    }
    onSelect(template);
  };

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: AwardTemplate, term: string) =>
    item.name.toLowerCase().includes(term) ||
    item.organizer.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<AwardTemplate>
          items={itemsForDisplay}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm danh hiệu, giải thưởng..."
          renderCategoryFilter={
            categories.length > 0 ? (
              <Space wrap size={4} style={{ marginBottom: 8 }}>
                <Tag
                  color={category === 'all' ? 'blue' : 'default'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setCategory('all')}
                >
                  📋 Tất cả
                </Tag>
                {categories.map((cat) => (
                  <Tag
                    key={cat}
                    color={category === cat ? 'blue' : 'default'}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </Tag>
                ))}
              </Space>
            ) : undefined
          }
          searchFilter={searchFilter}
          renderItem={(item) => (
            <div>
              <Text strong>{item.name}</Text>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>{item.organizer}</Text>
              </div>
              <Tag color="orange" style={{ fontSize: 11, marginTop: 4 }}>
                {item.category}
              </Tag>
            </div>
          )}
          onSelect={handleSelect}
        />
      </Spin>
    </Card>
  );
};
