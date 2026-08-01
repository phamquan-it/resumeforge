// src/components/jobs/JobBoard.tsx
import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  FileText,
  Briefcase,
  Building,
  Download,
  Upload,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  Button,
  Input,
  Select,
  Space,
  Tag,
  Card,
  List,
  Empty,
  Typography,
  Modal,
  Upload as AntUpload,
  Divider,
  message,
} from 'antd';
import { extractJobFromJD } from '../../services/cohereAIService';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  addJob,
  updateJob,
  deleteJob,
  selectJob,
  updateJobStatus,
  updateJobATSScore,
  setJobFilter,
  type SavedJob,
} from '../../store/slices/jobSlice';
import { useATSCheck } from '../../hooks/useATSCheck';

const { Title, Text } = Typography;

interface JobBoardProps {
  onSelectJobForCV?: (jobId: string) => void;
  onCheckATS?: (jobId: string) => void;
}

const statusOptions: SavedJob['status'][] = ['saved', 'applied', 'interviewing', 'rejected', 'offered'];
const statusColors: Record<SavedJob['status'], string> = {
  saved: 'default',
  applied: 'blue',
  interviewing: 'orange',
  rejected: 'red',
  offered: 'green',
};
const statusIcons: Record<SavedJob['status'], React.ReactNode> = {
  saved: <Clock size={14} />,
  applied: <FileText size={14} />,
  interviewing: <Eye size={14} />,
  rejected: <XCircle size={14} />,
  offered: <CheckCircle size={14} />,
};

const sourceOptions = ['LinkedIn', 'TopDev', 'ITviec', 'VietnamWorks', 'Email', 'Referral', 'Manual', 'Other'];

const emptyForm = {
  title: '',
  company: '',
  description: '',
  technologies: '',
  requiredSkills: '',
  keywords: '',
  source: 'Manual',
  url: '',
  salary: '',
  location: '',
};

export const JobBoard: React.FC<JobBoardProps> = ({
  onSelectJobForCV,
  onCheckATS,
}) => {
  const dispatch = useAppDispatch();
  const jobs = useAppSelector((state) => state.jobs.jobs);
  const filter = useAppSelector((state) => state.jobs.filter);
  const selectedJobId = useAppSelector((state) => state.jobs.selectedJobId);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingJob, setEditingJob] = useState<SavedJob | null>(null);
  const [showDetail, setShowDetail] = useState<string | null>(null);
  const [jobForm, setJobForm] = useState({ ...emptyForm });
  const [aiLoading, setAiLoading] = useState(false);

  const { checkATS, isChecking } = useATSCheck();

  const filteredJobs = jobs.filter((job) => {
    const matchStatus = filter.status === 'all' || job.status === filter.status;
    const matchSource = filter.source === 'all' || job.source === filter.source;
    const matchSearch =
      !filter.search ||
      job.title.toLowerCase().includes(filter.search.toLowerCase()) ||
      job.company.toLowerCase().includes(filter.search.toLowerCase()) ||
      job.description.toLowerCase().includes(filter.search.toLowerCase());
    return matchStatus && matchSource && matchSearch;
  });

  const resetForm = () => {
    setJobForm({ ...emptyForm });
    setEditingJob(null);
    setShowAddForm(false);
  };

  const handleSaveJob = () => {
    if (!jobForm.title || !jobForm.company) {
      Modal.warning({ title: 'Vui lòng nhập ít nhất tên công việc và công ty!' });
      return;
    }
    const data: Omit<SavedJob, 'id' | 'dateSaved'> = {
      title: jobForm.title,
      company: jobForm.company,
      description: jobForm.description,
      technologies: jobForm.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      requiredSkills: jobForm.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean),
      keywords: jobForm.keywords.split(',').map((k) => k.trim()).filter(Boolean),
      source: jobForm.source,
      url: jobForm.url,
      salary: jobForm.salary,
      location: jobForm.location,
      status: 'saved',
    };

    if (editingJob) {
      dispatch(updateJob({ id: editingJob.id, data }));
    } else {
      dispatch(addJob(data));
    }
    resetForm();
  };

  // AI tự hoàn thành các trường còn lại từ Mô tả công việc.
  const handleAIFill = async () => {
    if (!jobForm.description.trim()) {
      message.warning('Vui lòng nhập Mô tả công việc (JD) trước để AI hoàn thành!');
      return;
    }
    setAiLoading(true);
    try {
      const extracted = await extractJobFromJD(jobForm.description);
      setJobForm((prev) => ({
        ...prev,
        title: extracted.title || prev.title,
        company: extracted.company || prev.company,
        location: extracted.location || prev.location,
        url: extracted.url || prev.url,
        salary: extracted.salary || prev.salary,
        technologies: extracted.technologies || prev.technologies,
        requiredSkills: extracted.requiredSkills || prev.requiredSkills,
        keywords: extracted.keywords || prev.keywords,
      }));
      if (!extracted.title && !extracted.company) {
        message.info('AI không trích được thông tin rõ ràng, bạn có thể điều chỉnh thêm.');
      } else {
        message.success('✨ AI đã hoàn thành thông tin từ JD!');
      }
    } catch (error) {
      console.error('AI fill job error:', error);
      message.error('Không thể gọi AI. Vui lòng thử lại!');
    } finally {
      setAiLoading(false);
    }
  };

  const handleEdit = (job: SavedJob) => {
    setEditingJob(job);
    setShowAddForm(true);
    setJobForm({
      title: job.title,
      company: job.company,
      description: job.description,
      technologies: job.technologies.join(', '),
      requiredSkills: job.requiredSkills.join(', '),
      keywords: job.keywords.join(', '),
      source: job.source,
      url: job.url || '',
      salary: job.salary || '',
      location: job.location || '',
    });
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Xóa job này?',
      onOk: () => dispatch(deleteJob(id)),
    });
  };

  const handleCheckATS = async (job: SavedJob) => {
    // Kích hoạt job trước để ATS nhanh (pre-fill ở drawer cũng dùng job active).
    dispatch(selectJob(job.id));
    const result = await checkATS(job.description);
    if (result) {
      dispatch(updateJobATSScore({ id: job.id, score: result.score }));
    }
    if (onCheckATS) {
      onCheckATS(job.id);
    }
  };

  const handleGenerateCV = (job: SavedJob) => {
    dispatch(selectJob(job.id));
    if (onSelectJobForCV) {
      onSelectJobForCV(job.id);
    }
    dispatch(updateJobStatus({ id: job.id, status: 'applied' }));
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jobs_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as SavedJob[];
        data.forEach((job) => {
          dispatch(addJob({
            title: job.title,
            company: job.company,
            description: job.description,
            technologies: job.technologies || [],
            requiredSkills: job.requiredSkills || [],
            keywords: job.keywords || [],
            source: job.source || 'Manual',
            url: job.url || '',
            salary: job.salary || '',
            location: job.location || '',
            status: 'saved',
          }));
        });
        Modal.success({ title: `Đã import ${data.length} công việc!` });
      } catch {
        Modal.error({ title: 'File không hợp lệ!' });
      }
    };
    reader.readAsText(file);
    return false;
  };

  return (
    <Card title={
      <Space>
        <Briefcase size={24} />
        <Title level={4} style={{ margin: 0 }}>Job Board</Title>
        <Tag color="blue">{jobs.length}</Tag>
      </Space>
    }>
      {/* Header actions */}
      <Space style={{ marginBottom: 16 }}>
        <AntUpload beforeUpload={handleImport} showUploadList={false} accept=".json">
          <Button icon={<Upload size={16} />}>Import</Button>
        </AntUpload>
        <Button icon={<Download size={16} />} onClick={handleExport}>
          Export
        </Button>
        <Button type="primary" icon={<Plus size={16} />} onClick={() => { setShowAddForm(!showAddForm); setEditingJob(null); }}>
          Thêm job
        </Button>
      </Space>

      {/* Filter */}
      <Space wrap style={{ marginBottom: 16 }}>
        <Input
          prefix={<Briefcase size={16} />}
          allowClear
          placeholder="Tìm kiếm job..."
          value={filter.search}
          onChange={(e) => dispatch(setJobFilter({ search: e.target.value }))}
          style={{ width: 220 }}
        />
        <Select
          value={filter.status}
          onChange={(v) => dispatch(setJobFilter({ status: v }))}
          style={{ width: 150 }}
          options={[
            { value: 'all', label: 'Tất cả trạng thái' },
            ...statusOptions.map((s) => ({ value: s, label: s.charAt(0).toUpperCase() + s.slice(1) })),
          ]}
        />
        <Select
          value={filter.source}
          onChange={(v) => dispatch(setJobFilter({ source: v }))}
          style={{ width: 150 }}
          options={[
            { value: 'all', label: 'Tất cả nguồn' },
            ...sourceOptions.map((s) => ({ value: s, label: s })),
          ]}
        />
      </Space>

      {/* Add/Edit Form */}
      {(showAddForm || editingJob) && (
        <Card size="small" style={{ marginBottom: 16, background: '#fafafa' }}>
          <Title level={5} style={{ marginTop: 0 }}>
            {editingJob ? 'Sửa job' : 'Thêm job mới'}
          </Title>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <Input placeholder="Tiêu đề công việc *" value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} />
            <Input placeholder="Tên công ty *" value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })} />
            <Input placeholder="Địa điểm" value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} />
            <Input placeholder="Link ứng tuyển" value={jobForm.url} onChange={(e) => setJobForm({ ...jobForm, url: e.target.value })} />
            <Input placeholder="Mức lương" value={jobForm.salary} onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })} />
            <Select
              value={jobForm.source}
              onChange={(v) => setJobForm({ ...jobForm, source: v })}
              options={sourceOptions.map((s) => ({ value: s, label: s }))}
            />
          </div>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text type="secondary" style={{ fontSize: 12 }}>Mô tả công việc (JD)</Text>
            <Button
              size="small"
              type="primary"
              ghost
              icon={aiLoading ? <Loader2 className="spin" size={14} /> : <Sparkles size={14} />}
              onClick={handleAIFill}
              loading={aiLoading}
              disabled={!jobForm.description.trim()}
              title="AI tự điền các trường còn lại từ JD"
            >
              {aiLoading ? 'Đang phân tích...' : '✨ AI hoàn thành'}
            </Button>
          </div>
          <Input.TextArea style={{ marginTop: 4 }} placeholder="Dán mô tả công việc tại đây, sau đó bấm '✨ AI hoàn thành' để tự điền các trường khác..." value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} rows={3} />
          <Space direction="vertical" style={{ marginTop: 8, width: '100%' }}>
            <Input placeholder="Công nghệ (cách nhau bằng dấu phẩy)" value={jobForm.technologies} onChange={(e) => setJobForm({ ...jobForm, technologies: e.target.value })} />
            <Input placeholder="Kỹ năng yêu cầu (cách nhau bằng dấu phẩy)" value={jobForm.requiredSkills} onChange={(e) => setJobForm({ ...jobForm, requiredSkills: e.target.value })} />
            <Input placeholder="Từ khóa (cách nhau bằng dấu phẩy)" value={jobForm.keywords} onChange={(e) => setJobForm({ ...jobForm, keywords: e.target.value })} />
          </Space>
          <Space style={{ marginTop: 12 }}>
            <Button onClick={resetForm}>Hủy</Button>
            <Button type="primary" onClick={handleSaveJob}>
              {editingJob ? 'Cập nhật' : 'Thêm'}
            </Button>
          </Space>
        </Card>
      )}

      {/* Job List */}
      {filteredJobs.length === 0 ? (
        <Empty description="Chưa có job nào" />
      ) : (
        <List
          dataSource={filteredJobs}
          renderItem={(job) => (
            <Card
              size="small"
              hoverable
              onClick={() => dispatch(selectJob(job.id))}
              style={{
                marginBottom: 8,
                cursor: 'pointer',
                border: selectedJobId === job.id
                  ? '2px solid #1677ff'
                  : '1px solid #f0f0f0',
                background: selectedJobId === job.id ? '#f5f8ff' : '#fff',
              }}
              title={
                <Space wrap>
                  {selectedJobId === job.id && (
                    <Tag color="blue">
                      <CheckCircle size={12} /> Active
                    </Tag>
                  )}
                  <Text strong>{job.title}</Text>
                  <Tag icon={<Building size={12} />}>{job.company}</Tag>
                  {job.location && <Text type="secondary" style={{ fontSize: 12 }}>{job.location}</Text>}
                </Space>
              }
              extra={
                <Space onClick={(e) => e.stopPropagation()}>
                  <Button size="small" icon={<Edit2 size={14} />} onClick={() => handleEdit(job)} title="Sửa" />
                  <Button size="small" danger icon={<Trash2 size={14} />} onClick={() => handleDelete(job.id)} title="Xóa" />
                </Space>
              }
            >
              <Space direction="vertical" size={6} style={{ width: '100%' }} onClick={(e) => e.stopPropagation()}>
                <Space wrap>
                  <Tag color={statusColors[job.status]} icon={statusIcons[job.status]}>
                    {job.status}
                  </Tag>
                  <Tag>{job.source}</Tag>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {new Date(job.dateSaved).toLocaleDateString('vi-VN')}
                  </Text>
                  {job.atsScore !== undefined && (
                    <Tag color={job.atsScore >= 80 ? 'green' : job.atsScore >= 60 ? 'orange' : 'red'}>
                      <TrendingUp size={12} /> {job.atsScore}
                    </Tag>
                  )}
                </Space>

                <Space wrap size={4}>
                  {job.technologies.slice(0, 5).map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                  {job.technologies.length > 5 && <Tag>+{job.technologies.length - 5}</Tag>}
                </Space>

                <Space onClick={(e) => e.stopPropagation()}>
                  <Button
                    size="small"
                    type={selectedJobId === job.id ? 'primary' : 'default'}
                    icon={<TrendingUp size={14} />}
                    loading={isChecking}
                    onClick={() => handleCheckATS(job)}
                    title="Check ATS (kích hoạt job này)"
                  >
                    ATS
                  </Button>
                  <Button size="small" icon={<FileText size={14} />} onClick={() => handleGenerateCV(job)} title="Tạo CV">
                    CV
                  </Button>
                  <Button size="small" onClick={() => setShowDetail(showDetail === job.id ? null : job.id)}>
                    {showDetail === job.id ? 'Thu gọn' : 'Chi tiết'}
                  </Button>
                </Space>

                {showDetail === job.id && (
                  <div style={{ background: '#fafafa', padding: 12, borderRadius: 8 }}>
                    <Text strong>Mô tả:</Text>
                    <p>{job.description}</p>
                    {job.requiredSkills.length > 0 && (
                      <>
                        <Text strong>Kỹ năng yêu cầu:</Text>
                        <div><Space wrap size={4}>{job.requiredSkills.map((skill) => <Tag key={skill} color="blue">{skill}</Tag>)}</Space></div>
                      </>
                    )}
                    {job.keywords.length > 0 && (
                      <>
                        <Text strong>Từ khóa:</Text>
                        <div><Space wrap size={4}>{job.keywords.map((key) => <Tag key={key} color="purple">{key}</Tag>)}</Space></div>
                      </>
                    )}
                    {job.url && (
                      <div style={{ marginTop: 8 }}>
                        <Text strong>Link:</Text>{' '}
                        <a href={job.url} target="_blank" rel="noopener noreferrer">{job.url}</a>
                      </div>
                    )}
                    <Divider style={{ margin: '8px 0' }} />
                    <Button
                      size="small"
                      onClick={() => {
                        const currentIndex = statusOptions.indexOf(job.status);
                        const next = statusOptions[(currentIndex + 1) % statusOptions.length];
                        dispatch(updateJobStatus({ id: job.id, status: next }));
                      }}
                    >
                      Cập nhật trạng thái
                    </Button>
                    {job.atsScore !== undefined && (
                      <Tag color={job.atsScore >= 80 ? 'green' : job.atsScore >= 60 ? 'orange' : 'red'} style={{ marginLeft: 8 }}>
                        {job.atsScore >= 80 ? '✅ Pass ATS' : job.atsScore >= 60 ? '⚠️ Cần cải thiện' : '❌ Chưa qua ATS'}
                      </Tag>
                    )}
                  </div>
                )}
              </Space>
            </Card>
          )}
        />
      )}
    </Card>
  );
};

export default JobBoard;
