// src/components/ExperienceSelector.tsx
import React, { useState, useEffect } from 'react';
import { ChevronDown, FolderOpen } from 'lucide-react';
import { Button, Card, Space, Tag, Typography, Spin } from 'antd';
import { TemplatePicker } from './TemplatePicker';
import { ExperienceStorage, type ExperienceTemplate } from '../utils/experienceStorage';

const { Text } = Typography;

interface ExperienceSelectorProps {
  onSelect: (template: ExperienceTemplate) => void;
  onClose?: () => void;
  currentCompany?: string;
  currentPosition?: string;
}

export const ExperienceSelector: React.FC<ExperienceSelectorProps> = ({
  onSelect,
  onClose,
  currentCompany,
  currentPosition,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [templates, setTemplates] = useState<ExperienceTemplate[]>([]);
  const [recent, setRecent] = useState<ExperienceTemplate[]>([]);
  const [popular, setPopular] = useState<ExperienceTemplate[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [industry, setIndustry] = useState('all');
  const [loading, setLoading] = useState(false);
  const [storage] = useState(() => new ExperienceStorage());

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const [all, rc, pop, inds] = await Promise.all([
        storage.getAllTemplates(),
        storage.getRecentTemplates(5),
        storage.getPopularTemplates(5),
        storage.getIndustries(),
      ]);
      setTemplates(all);
      setRecent(rc);
      setPopular(pop);
      setIndustries(inds);
    } catch (error) {
      console.error('Error loading templates:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    const initStorage = async () => {
      await storage.init();
      await loadTemplates();
    };
    initStorage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelect = async (template: ExperienceTemplate) => {
    await storage.incrementUsage(template.id);
    onSelect(template);
    setIsOpen(false);
  };

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (!next && onClose) onClose();
  };

  const suggestions =
    currentCompany || currentPosition
      ? templates
          .filter(
            (t) =>
              (currentCompany && t.company.toLowerCase().includes(currentCompany.toLowerCase())) ||
              (currentPosition && t.position.toLowerCase().includes(currentPosition.toLowerCase()))
          )
          .slice(0, 3)
      : [];

  const itemsForDisplay =
    industry === 'all' ? templates : templates.filter((t) => t.industry === industry);

  const searchFilter = (item: ExperienceTemplate, term: string) =>
    item.company.toLowerCase().includes(term) ||
    item.position.toLowerCase().includes(term) ||
    item.description.toLowerCase().includes(term) ||
    item.technologies.some((tech) => tech.toLowerCase().includes(term)) ||
    item.industry.toLowerCase().includes(term);

  return (
    <div>
      <Button
        onClick={handleToggle}
        icon={<FolderOpen size={16} />}
        style={{ marginBottom: isOpen ? 8 : 0 }}
      >
        📋 Chọn mẫu kinh nghiệm <ChevronDown size={16} />
      </Button>

      {isOpen && (
        <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <Spin spinning={loading}>
            <TemplatePicker<ExperienceTemplate>
              items={itemsForDisplay}
              suggestedItems={industry === 'all' ? suggestions : []}
              recentItems={industry === 'all' ? recent : []}
              popularItems={industry === 'all' ? popular : []}
              placeholder="Tìm kiếm mẫu kinh nghiệm..."
              renderCategoryFilter={
                industries.length > 0 ? (
                  <Space wrap size={4} style={{ marginBottom: 8 }}>
                    <Tag
                      color={industry === 'all' ? 'blue' : 'default'}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setIndustry('all')}
                    >
                      Tất cả
                    </Tag>
                    {industries.map((ind) => (
                      <Tag
                        key={ind}
                        color={industry === ind ? 'blue' : 'default'}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setIndustry(ind)}
                      >
                        {ind}
                      </Tag>
                    ))}
                  </Space>
                ) : undefined
              }
              searchFilter={searchFilter}
              renderItem={(item) => (
                <div>
                  <Text strong>{item.position}</Text>{' '}
                  <Text type="secondary">@{item.company}</Text>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {item.description.length > 80
                        ? item.description.slice(0, 80) + '...'
                        : item.description}
                    </Text>
                  </div>
                  <Space size={4} wrap style={{ marginTop: 4 }}>
                    {item.technologies.slice(0, 4).map((tech) => (
                      <Tag key={tech} style={{ fontSize: 11 }}>{tech}</Tag>
                    ))}
                    {item.technologies.length > 4 && (
                      <Tag style={{ fontSize: 11 }}>+{item.technologies.length - 4}</Tag>
                    )}
                  </Space>
                </div>
              )}
              onSelect={handleSelect}
            />
          </Spin>
        </Card>
      )}
    </div>
  );
};

export type { ExperienceTemplate };
