// src/components/skills/SkillItem.tsx
import React, { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import { Input, Button, Rate, Tag, Space } from 'antd';
import type { Skill } from '../../types';

interface SkillItemProps {
  skill: Skill;
  onUpdate: (id: string, field: keyof Skill, value: string | number) => void;
  onRemove: (id: string) => void;
  isAutoFilled?: boolean;
  showLevel?: boolean;
  showCategory?: boolean;
  compact?: boolean;
}

const levelLabels = ['Sơ cấp', 'Trung cấp', 'Khá', 'Giỏi', 'Xuất sắc'];

export const SkillItem: React.FC<SkillItemProps> = ({
  skill,
  onUpdate,
  onRemove,
  isAutoFilled = false,
  showLevel = true,
  showCategory = false,
  compact = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(skill.name);

  const handleSaveEdit = () => {
    if (editValue.trim()) {
      onUpdate(skill.id, 'name', editValue.trim());
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditValue(skill.name);
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: compact ? 8 : 16,
        padding: compact ? 6 : 8,
        background: isAutoFilled ? '#f6ffed' : '#fff',
        border: `1px solid ${isAutoFilled ? '#b7eb8f' : '#f0f0f0'}`,
        borderRadius: 8,
      }}
    >
      {/* Skill Name */}
      <div style={{ flex: 2, minWidth: 0 }}>
        {isEditing ? (
          <Space.Compact style={{ width: '100%' }}>
            <Input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onPressEnter={handleSaveEdit}
              placeholder="Nhập tên kỹ năng..."
              autoFocus
            />
            <Button icon={<Check size={16} />} onClick={handleSaveEdit} />
            <Button icon={<X size={16} />} onClick={handleCancelEdit} />
          </Space.Compact>
        ) : (
          <span onDoubleClick={() => setIsEditing(true)} style={{ cursor: 'pointer' }}>
            {skill.name ? (
              <strong>{skill.name}</strong>
            ) : (
              <span style={{ color: '#999' }}>Chưa đặt tên</span>
            )}
            {isAutoFilled && <Tag color="green" style={{ marginLeft: 6 }}>✨ Tự động</Tag>}
            <Button
              type="text"
              size="small"
              icon={<Edit2 size={12} />}
              onClick={() => {
                setEditValue(skill.name);
                setIsEditing(true);
              }}
              style={{ marginLeft: 4 }}
            />
          </span>
        )}
      </div>

      {/* Skill Level */}
      {showLevel && (
        <div style={{ flex: 1, minWidth: 0 }}>
          <Space size={6}>
            <Rate
              count={5}
              value={skill.level || 3}
              onChange={(v) => onUpdate(skill.id, 'level', v)}
              style={{ fontSize: compact ? 14 : 16 }}
            />
            <span style={{ fontSize: 12, color: '#666' }}>
              {levelLabels[(skill.level || 1) - 1] || 'Khá'}
            </span>
          </Space>
        </div>
      )}

      {/* Skill Category */}
      {showCategory && (
        <Input
          style={{ flex: 1, maxWidth: 160 }}
          placeholder="Danh mục"
          value={skill.category || ''}
          onChange={(e) => onUpdate(skill.id, 'category', e.target.value)}
        />
      )}

      {/* Remove Button */}
      <Button
        type="text"
        danger
        icon={<Trash2 size={compact ? 14 : 16} />}
        onClick={() => onRemove(skill.id)}
      />
    </div>
  );
};

export default SkillItem;
