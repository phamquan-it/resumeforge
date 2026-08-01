// src/components/skills/SkillSelector.tsx
// Bộ chọn mẫu kỹ năng để thêm nhanh vào CV.
import React, { useMemo, useState } from 'react';
import { Card, Tag, Space, Typography, Input, Empty } from 'antd';
import { skillTemplates } from '../../data/skillTemplates';

const { Text } = Typography;

const categoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  fullstack: 'Fullstack',
  devops: 'DevOps',
  mobile: 'Mobile',
  data: 'Data',
  'ai-engineer': 'AI Engineer',
  product: 'Product',
};

export interface SkillSuggestion {
  name: string;
  category: string;
}

interface SkillSelectorProps {
  existingNames: string[];
  onSelect: (suggestion: SkillSuggestion) => void;
  onClose?: () => void;
}

export const SkillSelector: React.FC<SkillSelectorProps> = ({
  existingNames,
  onSelect,
}) => {
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  // Gộp các mẫu theo danh mục thành danh sách kỹ năng riêng lẻ (loại trùng).
  const suggestions: SkillSuggestion[] = useMemo(() => {
    const seen = new Set<string>();
    const list: SkillSuggestion[] = [];
    Object.entries(skillTemplates).forEach(([cat, templates]) => {
      templates.forEach((template) => {
        template.split(',').map((s) => s.trim()).filter(Boolean).forEach((name) => {
          const key = name.toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            list.push({ name, category: cat });
          }
        });
      });
    });
    return list;
  }, []);

  const filtered = suggestions.filter((s) => {
    const matchCat = category === 'all' || s.category === category;
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const isAdded = (name: string) =>
    existingNames.some((n) => n.toLowerCase() === name.toLowerCase());

  return (
    <Card size="small" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <Text strong style={{ display: 'block', marginBottom: 8 }}>
        Chọn kỹ năng để thêm vào CV
      </Text>

      <Space wrap size={4} style={{ marginBottom: 8 }}>
        <Tag
          color={category === 'all' ? 'blue' : 'default'}
          style={{ cursor: 'pointer' }}
          onClick={() => setCategory('all')}
        >
          📋 Tất cả
        </Tag>
        {Object.keys(skillTemplates).map((cat) => (
          <Tag
            key={cat}
            color={category === cat ? 'blue' : 'default'}
            style={{ cursor: 'pointer' }}
            onClick={() => setCategory(cat)}
          >
            {categoryLabels[cat] || cat}
          </Tag>
        ))}
      </Space>

      <Input.Search
        placeholder="Tìm kỹ năng..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        allowClear
        style={{ marginBottom: 8 }}
      />

      <div style={{ maxHeight: 300, overflowY: 'auto' }}>
        {filtered.length === 0 ? (
          <Empty description="Không có kỹ năng phù hợp" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <Space wrap size={[6, 6]}>
            {filtered.map((s) => {
              const added = isAdded(s.name);
              return (
                <Tag
                  key={`${s.category}-${s.name}`}
                  color={added ? 'green' : 'geekblue'}
                  style={{ cursor: added ? 'default' : 'pointer', fontSize: 12 }}
                  onClick={() => !added && onSelect(s)}
                  title={added ? 'Đã có trong CV' : 'Bấm để thêm'}
                >
                  {s.name}
                </Tag>
              );
            })}
          </Space>
        )}
      </div>
    </Card>
  );
};

export default SkillSelector;
