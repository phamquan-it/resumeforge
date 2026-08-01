// src/components/projects/ListProjects.tsx
import React from 'react';
import { Plus, FolderOpen, Trash2, ExternalLink } from 'lucide-react';
import { Button, Card, Empty, Row, Col, Input, Space, Typography, Tag, Modal } from 'antd';
import type { Project } from '../../types';

const { Title } = Typography;

interface ListProjectsProps {
  projects: Project[];
  onUpdate: (id: string, field: keyof Project, value: string | string[]) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onSelectTemplate?: () => void;
  showTemplateSelector?: boolean;
}

export const ListProjects: React.FC<ListProjectsProps> = ({
  projects,
  onUpdate,
  onRemove,
  onAdd,
  onSelectTemplate,
  showTemplateSelector = false,
}) => {
  const handleRemove = (id: string) => {
    Modal.confirm({
      title: 'Xóa dự án?',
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
          <FolderOpen size={20} /> Dự án
          <Tag style={{ marginLeft: 8 }}>{projects.length}</Tag>
        </Title>
        <Space>
          {onSelectTemplate && (
            <Button icon={<FolderOpen size={16} />} onClick={onSelectTemplate}>
              {showTemplateSelector ? 'Đóng' : 'Chọn mẫu'}
            </Button>
          )}
          <Button type="primary" icon={<Plus size={16} />} onClick={onAdd}>
            Thêm dự án
          </Button>
        </Space>
      </div>

      {projects.length === 0 ? (
        <Card>
          <Empty description="Chưa có dự án nào" />
        </Card>
      ) : (
        <Row gutter={[16, 16]}>
          {projects.map((project) => (
            <Col xs={24} md={12} key={project.id}>
              <Card
                size="small"
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Input
                      variant="borderless"
                      style={{ flex: 1 }}
                      placeholder="Tên dự án"
                      value={project.name}
                      onChange={(e) => onUpdate(project.id, 'name', e.target.value)}
                    />
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                }
                extra={
                  <Button
                    type="text"
                    danger
                    size="small"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleRemove(project.id)}
                  />
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  <Input.TextArea
                    placeholder="Mô tả dự án..."
                    value={project.description}
                    onChange={(e) => onUpdate(project.id, 'description', e.target.value)}
                    rows={2}
                  />
                  <Input
                    placeholder="Công nghệ sử dụng (cách nhau bằng dấu phẩy)"
                    value={project.technologies.join(', ')}
                    onChange={(e) =>
                      onUpdate(
                        project.id,
                        'technologies',
                        e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter((t) => t)
                      )
                    }
                  />
                  {project.technologies.length > 0 && (
                    <Space wrap size={4}>
                      {project.technologies.map((tech, index) => (
                        <Tag key={index}>{tech}</Tag>
                      ))}
                    </Space>
                  )}
                  <Input
                    placeholder="Link dự án (optional)"
                    value={project.link || ''}
                    onChange={(e) => onUpdate(project.id, 'link', e.target.value)}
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

export default ListProjects;
