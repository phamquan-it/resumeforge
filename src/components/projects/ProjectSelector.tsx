// src/components/projects/ProjectSelector.tsx
import React, { useState, useEffect } from 'react';
import { Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from '../TemplatePicker';
import { ProjectStorage, type ProjectTemplate, defaultProjectTemplates } from '../../utils/projectStorage';

const { Text } = Typography;

interface ProjectSelectorProps {
  onSelect: (template: ProjectTemplate) => void;
  onClose?: () => void;
  currentProjectName?: string;
}

export const ProjectSelector: React.FC<ProjectSelectorProps> = ({
  onSelect,
  currentProjectName,
}) => {
  const [templates, setTemplates] = useState<ProjectTemplate[]>(defaultProjectTemplates);
  const [recent, setRecent] = useState<ProjectTemplate[]>([]);
  const [popular, setPopular] = useState<ProjectTemplate[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new ProjectStorage());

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
        console.error('Error loading project templates:', error);
        setTemplates(defaultProjectTemplates);
      }
      setLoading(false);
    };
    initStorage();
  }, [storage]);

  const handleSelect = async (template: ProjectTemplate) => {
    try {
      await storage.incrementUsage(template.id);
    } catch (error) {
      console.error('Error incrementing usage:', error);
    }
    onSelect(template);
  };

  // Lọc theo currentProjectName
  const suggestions = currentProjectName
    ? templates.filter((t) =>
        t.name.toLowerCase().includes(currentProjectName.toLowerCase())
      ).slice(0, 3)
    : [];

  // Lọc theo category đang chọn
  const itemsForDisplay =
    category === 'all' ? templates : templates.filter((t) => t.category === category);

  const searchFilter = (item: ProjectTemplate, term: string) =>
    item.name.toLowerCase().includes(term) ||
    item.description.toLowerCase().includes(term) ||
    item.technologies.some((t) => t.toLowerCase().includes(term)) ||
    item.category.toLowerCase().includes(term);

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Spin spinning={loading}>
        <TemplatePicker<ProjectTemplate>
          items={itemsForDisplay}
          suggestedItems={category === 'all' ? suggestions : []}
          recentItems={category === 'all' ? recent : []}
          popularItems={category === 'all' ? popular : []}
          placeholder="Tìm kiếm dự án..."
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
                {item.name}{' '}
                <Tag style={{ fontSize: 11 }}>{item.category}</Tag>
              </Text>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {item.description.length > 100
                    ? item.description.slice(0, 100) + '...'
                    : item.description}
                </Text>
              </div>
              <Space size={4} wrap style={{ marginTop: 4 }}>
                {item.technologies.slice(0, 5).map((tech) => (
                  <Tag key={tech} style={{ fontSize: 11 }}>{tech}</Tag>
                ))}
                {item.technologies.length > 5 && (
                  <Tag style={{ fontSize: 11 }}>+{item.technologies.length - 5}</Tag>
                )}
              </Space>
            </div>
          )}
          onSelect={handleSelect}
        />
      </Spin>
    </Card>
  );
};

export default ProjectSelector;
