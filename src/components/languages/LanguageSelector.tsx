// src/components/languages/LanguageSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';
import { LanguageStorage, type LanguageTemplate } from '../../utils/languageTemplates';

const { Text } = Typography;

interface LanguageSelectorProps {
  onSelect: (template: LanguageTemplate) => void;
  onClose?: () => void;
  currentLanguage?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  onSelect,
  currentLanguage,
}) => {
  const [templates, setTemplates] = useState<LanguageTemplate[]>([]);
  const [recent, setRecent] = useState<LanguageTemplate[]>([]);
  const [popular, setPopular] = useState<LanguageTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new LanguageStorage());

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
        console.error('Error loading language templates:', error);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: LanguageTemplate) => {
    await storage.incrementUsage(template.id);
    onSelect(template);
  };

  const suggestions =
    currentLanguage
      ? templates
          .filter(
            (t) =>
              t.name.toLowerCase().includes(currentLanguage.toLowerCase()) ||
              t.nativeName.toLowerCase().includes(currentLanguage.toLowerCase())
          )
          .slice(0, 3)
      : [];

  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: LanguageTemplate, term: string) =>
    item.name.toLowerCase().includes(term) ||
    item.nativeName.toLowerCase().includes(term) ||
    item.certificate?.toLowerCase().includes(term) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<LanguageTemplate>
          items={itemsForDisplay}
          suggestedItems={category === 'all' ? suggestions : []}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm ngôn ngữ..."
          renderCategoryFilter={
            categories.length > 0 ? (
              <Space wrap size={4} style={{ marginBottom: 8 }}>
                <Tag
                  color={category === 'all' ? 'blue' : 'default'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setCategory('all')}
                >
                  🌐 Tất cả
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
                {item.name} <Text type="secondary" style={{ fontSize: 12 }}>({item.nativeName})</Text>
              </Text>
              <div>
                <Text style={{ fontSize: 12 }}>{item.level}</Text>
                {item.certificate && <Text style={{ fontSize: 12 }}> • {item.certificate}</Text>}
                {item.score && <Text style={{ fontSize: 12 }}> • {item.score}</Text>}
              </div>
              <Tag color="blue" style={{ fontSize: 11, marginTop: 4 }}>{item.category}</Tag>
            </div>
          )}
          onSelect={handleSelect}
        />
      </Spin>
    </Card>
  );
};
