// src/components/certifications/CertificationSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';

const { Text } = Typography;

export interface CertificationTemplate {
  id: string;
  name: string;
  issuer: string;
  category: string;
  usageCount: number;
  lastUsed: string;
}

// Mẫu chứng chỉ có sẵn
export const defaultCertificationTemplates: CertificationTemplate[] = [
  { id: 'cert-1', name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', category: 'Cloud Computing', usageCount: 5, lastUsed: new Date().toISOString() },
  { id: 'cert-2', name: 'Google Cloud Professional Developer', issuer: 'Google Cloud', category: 'Cloud Computing', usageCount: 4, lastUsed: new Date().toISOString() },
  { id: 'cert-3', name: 'Microsoft Certified: Azure Developer Associate', issuer: 'Microsoft', category: 'Cloud Computing', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'cert-4', name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Cloud Native Computing Foundation', category: 'DevOps', usageCount: 4, lastUsed: new Date().toISOString() },
  { id: 'cert-5', name: 'Docker Certified Associate', issuer: 'Docker', category: 'DevOps', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'cert-6', name: 'ISTQB Certified Tester', issuer: 'ISTQB', category: 'Testing', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'cert-7', name: 'Scrum Master Certified (SMC)', issuer: 'ScrumStudy', category: 'Project Management', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'cert-8', name: 'PMP Certification', issuer: 'Project Management Institute', category: 'Project Management', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'cert-9', name: 'TOEIC 900+', issuer: 'ETS', category: 'Language', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'cert-10', name: 'IELTS 8.0', issuer: 'British Council', category: 'Language', usageCount: 3, lastUsed: new Date().toISOString() },
  { id: 'cert-11', name: 'CCNA - Cisco Certified Network Associate', issuer: 'Cisco', category: 'Networking', usageCount: 2, lastUsed: new Date().toISOString() },
  { id: 'cert-12', name: 'CompTIA Security+', issuer: 'CompTIA', category: 'Security', usageCount: 2, lastUsed: new Date().toISOString() },
];

// Storage sử dụng localStorage
export class CertificationStorage {
  private storageKey = 'cv_certification_templates';

  async init(): Promise<void> {
    try {
      const existing = localStorage.getItem(this.storageKey);
      if (!existing) {
        localStorage.setItem(this.storageKey, JSON.stringify(defaultCertificationTemplates));
      }
    } catch (error) {
      console.error('Error initializing certification storage:', error);
    }
  }

  async getAllTemplates(): Promise<CertificationTemplate[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) return JSON.parse(data);
      return defaultCertificationTemplates;
    } catch (error) {
      console.error('Error getting certification templates:', error);
      return defaultCertificationTemplates;
    }
  }

  async getRecentTemplates(limit: number = 5): Promise<CertificationTemplate[]> {
    const all = await this.getAllTemplates();
    return all.sort((a, b) => new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime()).slice(0, limit);
  }

  async getPopularTemplates(limit: number = 5): Promise<CertificationTemplate[]> {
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
      console.error('Error incrementing certification usage:', error);
    }
  }

  async searchTemplates(keyword: string): Promise<CertificationTemplate[]> {
    const all = await this.getAllTemplates();
    const k = keyword.toLowerCase();
    return all.filter(
      (t) =>
        t.name.toLowerCase().includes(k) ||
        t.issuer.toLowerCase().includes(k) ||
        t.category.toLowerCase().includes(k)
    );
  }

  async getCategories(): Promise<string[]> {
    const all = await this.getAllTemplates();
    return Array.from(new Set(all.map((t) => t.category)));
  }
}

interface CertificationSelectorProps {
  onSelect: (template: CertificationTemplate) => void;
  onClose?: () => void;
}

export const CertificationSelector: React.FC<CertificationSelectorProps> = ({ onSelect }) => {
  const [templates, setTemplates] = useState<CertificationTemplate[]>(defaultCertificationTemplates);
  const [recent, setRecent] = useState<CertificationTemplate[]>([]);
  const [popular, setPopular] = useState<CertificationTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new CertificationStorage());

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
        console.error('Error initializing certification storage:', error);
        setTemplates(defaultCertificationTemplates);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: CertificationTemplate) => {
    try {
      await storage.incrementUsage(template.id);
    } catch (error) {
      console.error('Error incrementing usage:', error);
    }
    onSelect(template);
  };

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: CertificationTemplate, term: string) =>
    item.name.toLowerCase().includes(term) ||
    item.issuer.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<CertificationTemplate>
          items={itemsForDisplay}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm chứng chỉ..."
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
                <Text type="secondary" style={{ fontSize: 12 }}>{item.issuer}</Text>
              </div>
              <Tag color="geekblue" style={{ fontSize: 11, marginTop: 4 }}>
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
