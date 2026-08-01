// src/components/education/EducationSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';
import {
  defaultEducationTemplates,
  EducationStorage,
  type EducationTemplate,
} from '../../utils/educationStorage';

const { Text } = Typography;

interface EducationSelectorProps {
  onSelect: (template: EducationTemplate) => void;
  onClose?: () => void;
  currentInstitution?: string;
  currentDegree?: string;
}

const formatDate = (d: string) => {
  if (!d) return '';
  const date = new Date(d);
  return date.toLocaleDateString('vi-VN', { year: 'numeric', month: 'short' });
};

export const EducationSelector: React.FC<EducationSelectorProps> = ({
  onSelect,
  currentInstitution,
  currentDegree,
}) => {
  const [templates, setTemplates] = useState<EducationTemplate[]>(defaultEducationTemplates);
  const [recent, setRecent] = useState<EducationTemplate[]>([]);
  const [popular, setPopular] = useState<EducationTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new EducationStorage());

  useEffect(() => {
    const initStorage = async () => {
      setLoading(true);
      try {
        await storage.init();
        const [all, rc, pop] = await Promise.all([
          storage.getAllTemplates(),
          storage.getRecentTemplates(5),
          storage.getPopularTemplates(5),
        ]);
        setTemplates(all);
        setRecent(rc);
        setPopular(pop);
        const cats = await storage.getCategories();
        setCategories(cats);
      } catch (error) {
        console.error('Error loading education templates:', error);
        setTemplates(defaultEducationTemplates);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: EducationTemplate) => {
    try {
      await storage.incrementUsage(template.id);
    } catch (error) {
      console.error('Error incrementing education usage:', error);
    }
    onSelect(template);
  };

  const suggestions = currentInstitution || currentDegree
    ? templates
        .filter(
          (t) =>
            (currentInstitution &&
              t.institution.toLowerCase().includes(currentInstitution.toLowerCase())) ||
            (currentDegree && t.degree.toLowerCase().includes(currentDegree.toLowerCase()))
        )
        .slice(0, 3)
    : [];

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: EducationTemplate, term: string) =>
    item.institution.toLowerCase().includes(term) ||
    item.degree.toLowerCase().includes(term) ||
    item.field.toLowerCase().includes(term) ||
    item.description?.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<EducationTemplate>
          items={itemsForDisplay}
          suggestedItems={category === 'all' ? suggestions : []}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm mẫu học vấn..."
          renderCategoryFilter={
            categories.length > 0 ? (
              <Space wrap size={4} style={{ marginBottom: 8 }}>
                <Tag
                  color={category === 'all' ? 'blue' : 'default'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setCategory('all')}
                >
                  📚 Tất cả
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
              <Text strong>
                {item.degree} <Tag style={{ fontSize: 11 }}>{item.field}</Tag>
              </Text>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {item.institution}
                </Text>{' '}
                <Text style={{ fontSize: 12 }}>
                  ({formatDate(item.startDate)} - {formatDate(item.endDate)})
                </Text>
              </div>
              {item.description && (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {item.description.length > 80 ? item.description.slice(0, 80) + '...' : item.description}
                </Text>
              )}
            </div>
          )}
          onSelect={handleSelect}
        />
      </Spin>
    </Card>
  );
};
