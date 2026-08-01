// src/components/certifications/ListCertifications.tsx
import React from 'react';
import { Plus, Award, Trash2 } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, DatePicker, Space, Typography, Tag, Modal } from 'antd';
import dayjs from 'dayjs';
import type { Certification } from '../../types';

const { Title } = Typography;

interface ListCertificationsProps {
  certifications: Certification[];
  onUpdate: (id: string, field: keyof Certification, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListCertifications: React.FC<ListCertificationsProps> = ({
  certifications,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa chứng chỉ?',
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
          <Award size={20} /> Chứng chỉ
          <Tag style={{ marginLeft: 8 }}>{certifications.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button icon={<Award size={16} />} onClick={onSelectTemplate}>
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm chứng chỉ
          </Button>
        </Space>
      </div>

      {certifications.length === 0 ? (
        <Card>
          <Empty description="Chưa có chứng chỉ nào" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {certifications.map((cert) => (
            <Col xs={24} md={12} key={cert.id}>
              <Card
                size="small"
                title={
                  <Input
                    variant="borderless"
                    placeholder="Tên chứng chỉ"
                    value={cert.name}
                    onChange={(e) => onUpdate(cert.id, 'name', e.target.value)}
                  />
                }
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(cert.id)}
                  />
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <Input
                    placeholder="Tổ chức cấp"
                    value={cert.issuer}
                    onChange={(e) => onUpdate(cert.id, 'issuer', e.target.value)}
                  />
                  <Row gutter={8}>
                    <Col span={12}>
                      <DatePicker
                        placeholder="Ngày cấp"
                        style={{ width: '100%' }}
                        value={cert.date ? dayjs(cert.date) : null}
                        onChange={(d) => onUpdate(cert.id, 'date', d ? d.format('YYYY-MM-DD') : '')}
                      />
                    </Col>
                    <Col span={12}>
                      <DatePicker
                        placeholder="Hết hạn (optional)"
                        style={{ width: '100%' }}
                        value={cert.expiryDate ? dayjs(cert.expiryDate) : null}
                        onChange={(d) =>
                          onUpdate(cert.id, 'expiryDate', d ? d.format('YYYY-MM-DD') : '')
                        }
                      />
                    </Col>
                  </Row>
                  <Row gutter={8}>
                    <Col span={12}>
                      <Input
                        placeholder="Mã chứng chỉ (optional)"
                        value={cert.credentialId || ''}
                        onChange={(e) => onUpdate(cert.id, 'credentialId', e.target.value)}
                      />
                    </Col>
                    <Col span={12}>
                      <Input
                        placeholder="Link chứng chỉ (optional)"
                        value={cert.url || ''}
                        onChange={(e) => onUpdate(cert.id, 'url', e.target.value)}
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
