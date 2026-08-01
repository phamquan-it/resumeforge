// src/components/jobs/JobCard.tsx
import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { Button, Card, Space, Tag } from 'antd';

interface JobCardProps {
  job: {
    id: string;
    title: string;
    icon: string;
    technologies: string[];
    experienceLevel: 'Junior' | 'Mid' | 'Senior';
    description?: string;
    requiredSkills?: string[];
  };
  isSelected: boolean;
  onClick: () => void;
  onViewDetails?: () => void;
  showDetails?: boolean;
  compact?: boolean;
}

const levelColor: Record<string, string> = {
  junior: 'blue',
  mid: 'orange',
  senior: 'red',
};

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isSelected,
  onClick,
  onViewDetails,
  showDetails = false,
  compact = false,
}) => {
  return (
    <Card
      hoverable
      size="small"
      onClick={onClick}
      style={{
        border: `2px solid ${isSelected ? '#1677ff' : '#f0f0f0'}`,
        cursor: 'pointer',
      }}
      title={
        <Space>
          <img src={job.icon} alt={job.title} style={{ width: 24, height: 24 }} />
          <div>
            <div style={{ fontWeight: 600 }}>{job.title}</div>
            <Tag color={levelColor[job.experienceLevel.toLowerCase()] || 'default'}>
              {job.experienceLevel}
            </Tag>
          </div>
          {isSelected && <Check size={14} color="#1677ff" />}
        </Space>
      }
      extra={
        onViewDetails ? (
          <Button type="text" size="small" icon={<ChevronRight size={16} />} onClick={(e) => { e.stopPropagation(); onViewDetails(); }} />
        ) : undefined
      }
    >
      <Space wrap size={4}>
        {job.technologies.slice(0, compact ? 2 : 4).map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
        {job.technologies.length > (compact ? 2 : 4) && (
          <Tag>+{job.technologies.length - (compact ? 2 : 4)}</Tag>
        )}
      </Space>
      {showDetails && job.description && (
        <p style={{ marginTop: 8, marginBottom: 0, color: '#555', fontSize: 13 }}>
          {job.description}
        </p>
      )}
    </Card>
  );
};

export default JobCard;
