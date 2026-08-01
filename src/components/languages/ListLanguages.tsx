// src/components/languages/ListLanguages.tsx
import React from 'react';
import { Plus, Languages, Trash2 } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, Select, Space, Typography, Tag, Modal } from 'antd';
import type { Language } from '../../types';

const { Title } = Typography;

const levelOptions = ['Sơ cấp', 'Trung cấp', 'Cao cấp', 'Thành thạo', 'Bản ngữ'];

interface ListLanguagesProps {
  languages: Language[];
  onUpdate: (id: string, field: keyof Language, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListLanguages: React.FC<ListLanguagesProps> = ({
  languages,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa ngôn ngữ?',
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
          <Languages size={20} /> Ngôn ngữ
          <Tag style={{ marginLeft: 8 }}>{languages.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button icon={<Languages size={16} />} onClick={onSelectTemplate}>
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm ngôn ngữ
          </Button>
        </Space>
      </div>

      {languages.length === 0 ? (
        <Card>
          <Empty description="Chưa có ngôn ngữ nào" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {languages.map((lang) => (
            <Col xs={24} md={12} key={lang.id}>
              <Card
                size="small"
                title={
                  <Input
                    variant="borderless"
                    placeholder="Tên ngôn ngữ"
                    value={lang.name}
                    onChange={(e) => onUpdate(lang.id, 'name', e.target.value)}
                  />
                }
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(lang.id)}
                  />
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <Select
                    style={{ width: '100%' }}
                    value={lang.level}
                    onChange={(v) => onUpdate(lang.id, 'level', v)}
                    options={levelOptions.map((level) => ({ value: level, label: level }))}
                  />
                  <Row gutter={8}>
                    <Col span={12}>
                      <Input
                        placeholder="Chứng chỉ (optional)"
                        value={lang.certificate || ''}
                        onChange={(e) => onUpdate(lang.id, 'certificate', e.target.value)}
                      />
                    </Col>
                    <Col span={12}>
                      <Input
                        placeholder="Điểm số (optional)"
                        value={lang.score || ''}
                        onChange={(e) => onUpdate(lang.id, 'score', e.target.value)}
                      />
                    </Col>
                  </Row>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default ListLanguages;
