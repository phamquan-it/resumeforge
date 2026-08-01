// src/components/hobbies/ListHobbies.tsx
import React from 'react';
import { Plus, Heart, Trash2 } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, Space, Typography, Tag, Modal } from 'antd';
import type { Hobby } from '../../types';

const { Title } = Typography;

interface ListHobbiesProps {
  hobbies: Hobby[];
  onUpdate: (id: string, field: keyof Hobby, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListHobbies: React.FC<ListHobbiesProps> = ({
  hobbies,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa sở thích?',
      onOk: () => onRemove(id),
    });
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          <Heart size={20} /> Sở thích
          <Tag style={{ marginLeft: 8 }}>{hobbies.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button icon={<Heart size={16} />} onClick={onSelectTemplate}>
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm sở thích
          </Button>
        </Space>
      </div>

      {hobbies.length === 0 ? (
        <Card>
          <Empty description="Chưa có sở thích nào" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {hobbies.map((hobby) => (
            <Col xs={24} md={12} key={hobby.id}>
              <Card
                size="small"
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(hobby.id)}
                  />
                }
              >
                <Space.Compact style={{ width: '100%' }} size="large">
                  <Input
                    style={{ width: 48, textAlign: 'center' }}
                    placeholder="🎯"
                    value={hobby.icon || ''}
                    onChange={(e) => onUpdate(hobby.id, 'icon', e.target.value)}
                    maxLength={2}
                  />
                  <Input
                    placeholder="Tên sở thích"
                    value={hobby.name}
                    onChange={(e) => onUpdate(hobby.id, 'name', e.target.value)}
                  />
                </Space.Compact>
                <Input
                  placeholder="Mô tả (optional)"
                  value={hobby.description || ''}
                  onChange={(e) => onUpdate(hobby.id, 'description', e.target.value)}
                  style={{ marginTop: 8 }}
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default ListHobbies;
