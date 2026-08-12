// src/components/jobs/JobGrid.tsx
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input, Select, Row, Col, Typography, Empty, Space } from 'antd';
import { JobCard } from './JobCard';
import { JobDrawer } from './JobDrawer';
import jobProfiles from '../../data/jobProfiles';

const { Title } = Typography;

interface JobGridProps {
  selectedJob: string;
  onSelectJob: (jobId: string) => void;
  title?: string;
  showSearch?: boolean;
  compact?: boolean;
  showDetails?: boolean;
  columns?: 2 | 3 | 4;
}

export const JobGrid: React.FC<JobGridProps> = ({
  selectedJob,
  onSelectJob,
  title = 'Chọn vị trí công việc',
  showSearch = true,
  compact = false,
  showDetails = false,
  columns = 3,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedJobDetail, setSelectedJobDetail] = useState<(typeof jobProfiles)[number] | null>(null);

  const filteredJobs = jobProfiles.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchLevel = filterLevel === 'all' || job.experienceLevel.toLowerCase() === filterLevel;
    return matchSearch && matchLevel;
  });

  const span = columns === 2 ? 12 : columns === 4 ? 6 : 8;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          {title}
        </Title>
        <Space>
          {showSearch && (
            <Input
              prefix={<Search size={16} />}
              allowClear
              placeholder="Tìm kiếm công việc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: 220 }}
            />
          )}
          <Select
            value={filterLevel}
            onChange={setFilterLevel}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'Tất cả cấp độ' },
              { value: 'junior', label: 'Junior' },
              { value: 'mid', label: 'Mid' },
              { value: 'senior', label: 'Senior' },
            ]}
          />
        </Space>
      </div>

      {filteredJobs.length === 0 ? (
        <Empty description="Không tìm thấy công việc phù hợp" style={{ padding: 24 }} />
      ) : (
        <Row gutter={[12, 12]}>
          {filteredJobs.map((job) => (
            <Col xs={24} sm={12} md={span} key={job.id}>
              <JobCard
                job={job}
                isSelected={selectedJob === job.id}
                onClick={() => onSelectJob(job.id)}
                onViewDetails={() => {
                  setSelectedJobDetail(job);
                  setDrawerOpen(true);
                }}
                showDetails={showDetails}
                compact={compact}
              />
            </Col>
          ))}
        </Row>
      )}

      <JobDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        job={selectedJobDetail}
        onSelect={onSelectJob}
        isSelected={selectedJob === selectedJobDetail?.id}
      />
    </div>
  );
};

export default JobGrid;
