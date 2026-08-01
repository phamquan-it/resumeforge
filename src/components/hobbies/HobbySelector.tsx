// src/components/hobbies/HobbySelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';
import { HobbyStorage, type HobbyTemplate } from '../../utils/hobbyStorage';

const { Text } = Typography;

interface HobbySelectorProps {
  onSelect: (template: HobbyTemplate) => void;
  onClose?: () => void;
  currentHobbyName?: string;
}

export const HobbySelector: React.FC<HobbySelectorProps> = ({
  onSelect,
  currentHobbyName,
}) => {
  const [templates, setTemplates] = useState<HobbyTemplate[]>([]);
  const [recent, setRecent] = useState<HobbyTemplate[]>([]);
  const [popular, setPopular] = useState<HobbyTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new HobbyStorage());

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
        console.error('Error loading hobby templates:', error);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: HobbyTemplate) => {
    await storage.incrementUsage(template.id);
    onSelect(template);
  };

  const suggestions =
    currentHobbyName
      ? templates
          .filter((t) => t.name.toLowerCase().includes(currentHobbyName.toLowerCase()))
          .slice(0, 3)
      : [];

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: HobbyTemplate, term: string) =>
    item.name.toLowerCase().includes(term) ||
    item.description?.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<HobbyTemplate>
          items={itemsForDisplay}
          suggestedItems={category === 'all' ? suggestions : []}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm sở thích..."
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
              <Text strong>
                {item.icon || '❤️'} {item.name}{' '}
                <Tag style={{ fontSize: 11 }}>{item.category}</Tag>
              </Text>
              {item.description && (
                <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
                  {item.description.length > 60
                    ? item.description.slice(0, 60) + '...'
                    : item.description}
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
