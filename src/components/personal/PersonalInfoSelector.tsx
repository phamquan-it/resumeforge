// src/components/personal/PersonalInfoSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';
import { PersonalInfoStorage, type PersonalInfoTemplate } from '../../utils/personalInfoStorage';

const { Text } = Typography;

interface PersonalInfoSelectorProps {
  onSelect: (template: PersonalInfoTemplate) => void;
  onClose?: () => void;
  currentName?: string;
  currentTitle?: string;
}

export const PersonalInfoSelector: React.FC<PersonalInfoSelectorProps> = ({
  onSelect,
  currentName,
  currentTitle,
}) => {
  const [templates, setTemplates] = useState<PersonalInfoTemplate[]>([]);
  const [recent, setRecent] = useState<PersonalInfoTemplate[]>([]);
  const [popular, setPopular] = useState<PersonalInfoTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new PersonalInfoStorage());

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
        console.error('Error loading personal info templates:', error);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: PersonalInfoTemplate) => {
    await storage.incrementUsage(template.id);
    onSelect(template);
  };

  const suggestions =
    currentName || currentTitle
      ? templates
          .filter(
            (t) =>
              (currentName && t.fullName.toLowerCase().includes(currentName.toLowerCase())) ||
              (currentTitle && t.title.toLowerCase().includes(currentTitle.toLowerCase()))
          )
          .slice(0, 3)
      : [];

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: PersonalInfoTemplate, term: string) =>
    item.fullName.toLowerCase().includes(term) ||
    item.title.toLowerCase().includes(term) ||
    item.email.toLowerCase().includes(term) ||
    item.address.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<PersonalInfoTemplate>
          items={itemsForDisplay}
          suggestedItems={category === 'all' ? suggestions : []}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm mẫu thông tin..."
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
                {item.fullName} <Tag style={{ fontSize: 11 }}>{item.title}</Tag>
              </Text>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  📧 {item.email} • 📱 {item.phone}
                </Text>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>📍 {item.address}</Text>
              </div>
              {item.website && (
                <div>
                  <Text type="secondary" style={{ fontSize: 12 }}>🌐 {item.website}</Text>
                </div>
              )}
            </div>
          )}
          onSelect={handleSelect}
        />
      </Spin>
    </Card>
  );
};
