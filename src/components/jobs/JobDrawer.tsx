// src/components/jobs/JobDrawer.tsx
import React from 'react';
import { Briefcase, TrendingUp, Check } from 'lucide-react';
import { Drawer, Tag, Space, Button, Typography, Empty } from 'antd';
import type { JobProfile } from '../../types';

const { Title, Text } = Typography;

interface JobDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  job?: JobProfile | null;
  onSelect?: (jobId: string) => void;
  isSelected?: boolean;
}

export const JobDrawer: React.FC<JobDrawerProps> = ({
  isOpen,
  onClose,
  job,
  onSelect,
  isSelected = false,
}) => {
  const levelColor = (level?: string) => {
    switch ((level || '').toLowerCase()) {
      case 'junior': return 'blue';
      case 'mid': return 'orange';
      case 'senior': return 'red';
      default: return 'default';
    }
  };

  const handleSelect = () => {
    if (job && onSelect) {
      onSelect(job.id);
      onClose();
    }
  };

  return (
    <Drawer
      title={
        <Space>
          <span style={{ fontSize: 20 }}>{job?.icon || '💼'}</span>
          <div>
            <Title level={5} style={{ margin: 0 }}>
              {job?.title || 'Chi tiết công việc'}
            </Title>
            {job && <Tag color={levelColor(job.experienceLevel)}>{job.experienceLevel}</Tag>}
          </div>
        </Space>
      }
      open={isOpen}
      onClose={onClose}
      width={420}
      destroyOnClose
      footer={
        <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>Đóng</Button>
          {job && onSelect && (
            <Button
              type="primary"
              icon={isSelected ? <Check size={16} /> : <TrendingUp size={16} />}
              onClick={handleSelect}
            >
              {isSelected ? 'Đã chọn' : 'Chọn vị trí này'}
            </Button>
          )}
        </Space>
      }
    >
      {job ? (
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* Description */}
          <div>
            <Title level={5}><Briefcase size={16} /> Mô tả công việc</Title>
            <Text>{job.description}</Text>
          </div>

          {/* Technologies */}
          <div>
            <Title level={5}><TrendingUp size={16} /> Công nghệ sử dụng</Title>
            <Space wrap>
              {job.technologies.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </Space>
          </div>

          {/* Required Skills */}
          <div>
            <Title level={5}><Briefcase size={16} /> Kỹ năng yêu cầu</Title>
            <Space wrap>
              {job.requiredSkills.map((skill) => (
                <Tag key={skill} color="blue">{skill}</Tag>
              ))}
            </Space>
          </div>

          {/* Keywords */}
          <div>
            <Title level={5}> Từ khóa liên quan</Title>
            <Space wrap>
              {job.keywords.map((keyword) => (
                <Tag key={keyword} color="purple">{keyword}</Tag>
              ))}
            </Space>
          </div>

          {/* Stats */}
          <Space size="large">
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ margin: 0 }}>{job.technologies.length}</Title>
              <Text type="secondary">Công nghệ</Text>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ margin: 0 }}>{job.requiredSkills.length}</Title>
              <Text type="secondary">Kỹ năng</Text>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ margin: 0 }}>{job.keywords.length}</Title>
              <Text type="secondary">Từ khóa</Text>
            </div>
          </Space>
        </Space>
      ) : (
        <Empty description="Chọn một vị trí công việc để xem chi tiết" />
      )}
    </Drawer>
  );
};

export default JobDrawer;
