// src/components/education/ListEducation.tsx
import React from 'react';
import { Plus, GraduationCap, FolderOpen, Trash2 } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, DatePicker, Space, Typography, Tag, Modal } from 'antd';
import dayjs from 'dayjs';
import type { Education } from '../../types';

const { Title } = Typography;

interface ListEducationProps {
  educations: Education[];
  onUpdate: (id: string, field: keyof Education, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListEducation: React.FC<ListEducationProps> = ({
  educations,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa học vấn?',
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
          <GraduationCap size={20} /> Học vấn
          <Tag style={{ marginLeft: 8 }}>{educations.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button
              icon={<FolderOpen size={16} />}
              onClick={onSelectTemplate}
            >
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm học vấn
          </Button>
        </Space>
      </div>

      {educations.length === 0 ? (
        <Card>
          <Empty description="Chưa có thông tin học vấn" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {educations.map((edu) => (
            <Col xs={24} md={12} key={edu.id}>
              <Card
                size="small"
                title={
                  <Input
                    variant="borderless"
                    placeholder="Trường học"
                    value={edu.institution}
                    onChange={(e) => onUpdate(edu.id, 'institution', e.target.value)}
                  />
                }
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(edu.id)}
                  />
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <Row gutter={8}>
                    <Col span={12}>
                      <Input
                        placeholder="Bằng cấp"
                        value={edu.degree}
                        onChange={(e) => onUpdate(edu.id, 'degree', e.target.value)}
                      />
                    </Col>
                    <Col span={12}>
                      <Input
                        placeholder="Chuyên ngành"
                        value={edu.field}
                        onChange={(e) => onUpdate(edu.id, 'field', e.target.value)}
                      />
                    </Col>
                  </Row>
                  <Row gutter={8}>
                    <Col span={12}>
                      <DatePicker
                        placeholder="Ngày bắt đầu"
                        style={{ width: '100%' }}
                        value={edu.startDate ? dayjs(edu.startDate) : null}
                        onChange={(d) => onUpdate(edu.id, 'startDate', d ? d.format('YYYY-MM-DD') : '')}
                      />
                    </Col>
                    <Col span={12}>
                      <DatePicker
                        placeholder="Ngày kết thúc"
                        style={{ width: '100%' }}
                        value={edu.endDate ? dayjs(edu.endDate) : null}
                        onChange={(d) => onUpdate(edu.id, 'endDate', d ? d.format('YYYY-MM-DD') : '')}
                      />
                    </Col>
                  </Row>
                  <Input.TextArea
                    placeholder="Mô tả (optional)"
                    value={edu.description || ''}
                    onChange={(e) => onUpdate(edu.id, 'description', e.target.value)}
                    rows={2}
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

export default ListEducation;
