// src/components/awards/ListAwards.tsx
import React from 'react';
import { Plus, Trophy, Trash2 } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, Space, Typography, Tag, Modal } from 'antd';
import type { Award } from '../../types';

const { Title } = Typography;

interface ListAwardsProps {
  awards: Award[];
  onUpdate: (id: string, field: keyof Award, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListAwards: React.FC<ListAwardsProps> = ({
  awards,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa danh hiệu/giải thưởng?',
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
          <Trophy size={20} /> Danh hiệu & Giải thưởng
          <Tag style={{ marginLeft: 8 }}>{awards.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button icon={<Trophy size={16} />} onClick={onSelectTemplate}>
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm danh hiệu
          </Button>
        </Space>
      </div>

      {awards.length === 0 ? (
        <Card>
          <Empty description="Chưa có danh hiệu, giải thưởng nào" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {awards.map((award) => (
            <Col xs={24} md={12} key={award.id}>
              <Card
                size="small"
                title={
                  <Input
                    variant="borderless"
                    placeholder="Tên danh hiệu / giải thưởng"
                    value={award.name}
                    onChange={(e) => onUpdate(award.id, 'name', e.target.value)}
                  />
                }
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(award.id)}
                  />
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <Row gutter={8}>
                    <Col span={14}>
                      <Input
                        placeholder="Tổ chức trao tặng"
                        value={award.organizer}
                        onChange={(e) => onUpdate(award.id, 'organizer', e.target.value)}
                      />
                    </Col>
                    <Col span={10}>
                      <Input
                        placeholder="Năm (VD: 2023)"
                        value={award.year}
                        onChange={(e) => onUpdate(award.id, 'year', e.target.value)}
                      />
                    </Col>
                  </Row>
                  <Input.TextArea
                    placeholder="Mô tả thành tích (optional)"
                    autoSize={{ minRows: 2, maxRows: 4 }}
                    value={award.description || ''}
                    onChange={(e) => onUpdate(award.id, 'description', e.target.value)}
                  />
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};
