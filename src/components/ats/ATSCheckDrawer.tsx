import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle,
  TrendingUp,
  FileText,
  Tag,
  Lightbulb,
  Sparkles,
  Briefcase,
  Bot,
  Loader2,
  CheckSquare,
  Square,
} from 'lucide-react';
import { Drawer, Input, Button, Progress, Result, Space, Tag as AntTag, Typography, Alert, List, Divider, message, Checkbox } from 'antd';
import { useATSCheck } from '../../hooks/useATSCheck';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { updateJobATSScore } from '../../store/slices/jobSlice';
import { setCVData } from '../../store/slices/cvSlice';
import { fixCVForATS, type AIResponse } from '../../services/fakeAIService';
import { lenientImportCV } from '../../utils/importCV';
import type { CVData } from '../../types';

const { Text } = Typography;

// Nhãn section để hiển thị trong review panel.
const SECTION_LABELS: Record<string, string> = {
  summary: 'Tóm tắt',
  objective: 'Mục tiêu',
  skills: 'Kỹ năng',
  experience: 'Kinh nghiệm',
  education: 'Học vấn',
  projects: 'Dự án',
  personalInfo: 'Thông tin cá nhân',
  certifications: 'Chứng chỉ',
  awards: 'Danh hiệu',
  languages: 'Ngôn ngữ',
  hobbies: 'Sở thích',
};

export const ATSCheckDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const jobs = useAppSelector((state) => state.jobs.jobs);
  const selectedJobId = useAppSelector((state) => state.jobs.selectedJobId);
  const cvData = useAppSelector((state) => state.cv.data);
  // Job đang active (nếu có) — dùng để ATS nhanh + AI fix.
  const activeJob = jobs.find((j) => j.id === selectedJobId) || null;

  const [jobDescription, setJobDescription] = useState('');
  const [hasChecked, setHasChecked] = useState(false);

  // State cho AI Fix toàn diện.
  const [fixLoading, setFixLoading] = useState(false);
  const [fixResult, setFixResult] = useState<AIResponse | null>(null);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);

  const {
    checkATS,
    isChecking,
    result,
    error,
    score,
    matchedSkills,
    missingSkills,
    suggestions,
    breakdown,
  } = useATSCheck();

  // Khi mở drawer, pre-fill JD từ job active để ATS nhanh.
  useEffect(() => {
    if (isOpen) {
      if (activeJob?.description) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setJobDescription(activeJob.description);
      }
      setHasChecked(false);
      setFixResult(null);
      setSelectedSections([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, selectedJobId]);

  const handleCheck = async () => {
    await checkATS(jobDescription);
    setHasChecked(true);
    // Lưu điểm ATS về job active.
    if (activeJob) {
      dispatch(updateJobATSScore({ id: activeJob.id, score: Math.round(score) }));
    }
  };

  // Gửi job + kết quả ATS + CV hiện tại cho AI để fix toàn diện.
  const handleFix = async () => {
    if (!result) return;
    setFixLoading(true);
    setFixResult(null);
    setSelectedSections([]);
    try {
      const res = await fixCVForATS({
        job: activeJob,
        currentCV: cvData,
        ats: {
          score,
          matchedSkills,
          missingSkills,
          suggestions,
          breakdown,
        },
      });
      setFixResult(res);
      if (res.cv) setSelectedSections(Object.keys(res.cv));
    } catch (error) {
      console.error('ATS AI Fix error:', error);
      setFixResult({ kind: 'message', text: 'Có lỗi xảy ra khi gọi AI fix. Vui lòng thử lại!' });
    } finally {
      setFixLoading(false);
    }
  };

  // Import các section đã chọn từ kết quả AI fix vào CV (merge lenient).
  const handleImportFix = () => {
    if (!fixResult?.cv) return;
    const suffix = Date.now();
    const partial: Partial<CVData> = {};
    const withIds = <T extends object>(items: T[]): (T & { id: string })[] =>
      items.map((item, i) => {
        const existingId = (item as { id?: unknown }).id;
        return { ...item, id: typeof existingId === 'string' && existingId ? existingId : `fix-${suffix}-${i}` };
      });

    if (selectedSections.includes('summary') && typeof fixResult.cv.summary === 'string') {
      partial.summary = fixResult.cv.summary;
    }
    if (selectedSections.includes('objective') && typeof fixResult.cv.objective === 'string') {
      partial.objective = fixResult.cv.objective;
    }
    if (selectedSections.includes('skills') && Array.isArray(fixResult.cv.skills)) {
      partial.skills = withIds(fixResult.cv.skills as object[]) as unknown as CVData['skills'];
    }
    if (selectedSections.includes('experience') && Array.isArray(fixResult.cv.experience)) {
      partial.experience = withIds(fixResult.cv.experience as object[]) as unknown as CVData['experience'];
    }
    if (selectedSections.includes('education') && Array.isArray(fixResult.cv.education)) {
      partial.education = withIds(fixResult.cv.education as object[]) as unknown as CVData['education'];
    }
    if (selectedSections.includes('personalInfo') && fixResult.cv.personalInfo) {
      partial.personalInfo = { ...cvData.personalInfo, ...fixResult.cv.personalInfo };
    }

    const merged = { ...cvData, ...partial } as CVData;
    const clean = lenientImportCV(merged, cvData);
    dispatch(setCVData(clean.data));
    message.success('✅ Đã áp dụng các phần đã chọn vào CV!');
    setFixResult(null);
    setSelectedSections([]);
  };

  const toggleSection = (key: string) => {
    setSelectedSections((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const cvKeys = fixResult?.cv ? Object.keys(fixResult.cv) : [];

  const getScoreLabel = (s: number) => {
    if (s >= 80) return 'Xuất sắc! CV của bạn rất phù hợp';
    if (s >= 60) return 'Tốt! Còn một vài điểm cần cải thiện';
    if (s >= 40) return 'Trung bình. Cần điều chỉnh nhiều hơn';
    return 'Cần cải thiện đáng kể. Xem gợi ý bên dưới';
  };

  return (
    <Drawer
      title={
        <Space>
          <Sparkles />
          <span>📊 ATS Compatibility Check</span>
        </Space>
      }
      placement="right"
      width={520}
      open={isOpen}
      onClose={onClose}
      destroyOnClose
      footer={
        hasChecked && result ? (
          <Button type="primary" block onClick={onClose} icon={<TrendingUp size={16} />}>
            Áp dụng gợi ý
          </Button>
        ) : undefined
      }
    >
      {/* JD Input */}
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <div>
          <Text strong>
            <FileText size={16} /> Mô tả công việc (Job Description) <Text type="danger">*</Text>
          </Text>
          <Input.TextArea
            placeholder="Paste job description here to check compatibility..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={4}
            disabled={isChecking}
            style={{ marginTop: 8 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            💡 Dán mô tả công việc từ LinkedIn, TopDev, hoặc email tuyển dụng
          </Text>
          {activeJob ? (
            <div style={{ marginTop: 8 }}>
              <AntTag color="blue" icon={<Briefcase size={12} />}>
                Active job: {activeJob.title} — {activeJob.company}
              </AntTag>
            </div>
          ) : (
            <div style={{ marginTop: 8 }}>
              <AntTag>Chưa chọn job active (nhấn vào job trong Job Board)</AntTag>
            </div>
          )}
        </div>

        <Button
          type="primary"
          block
          onClick={handleCheck}
          loading={isChecking}
          disabled={!jobDescription.trim()}
          icon={<TrendingUp size={18} />}
        >
          {isChecking ? 'Đang phân tích...' : 'Check ATS Compatibility'}
        </Button>

        {error && (
          <Result status="warning" title="Kiểm tra thất bại" subTitle={error} />
        )}

        {result && hasChecked && (
          <>
            <Result
              status="success"
              title={`${Math.round(score)}/100 điểm`}
              subTitle={getScoreLabel(score)}
            />

            {/* Breakdown */}
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <Text strong><Tag size={16} /> Skills</Text>
              <Progress percent={Math.round(breakdown.skills)} />
              <Text strong><TrendingUp size={16} /> Experience</Text>
              <Progress percent={Math.round(breakdown.experience)} />
              <Text strong><Tag size={16} /> Keywords</Text>
              <Progress percent={Math.round(breakdown.keywords)} />
              <Text strong><Sparkles size={16} /> Education</Text>
              <Progress percent={Math.round(breakdown.education)} />
            </Space>

            {/* Skills Match */}
            <div>
              <Text strong><CheckCircle size={16} /> Matched ({matchedSkills.length})</Text>
              <div style={{ margin: '8px 0' }}>
                {matchedSkills.map((skill, i) => (
                  <AntTag key={i} color="green">{skill}</AntTag>
                ))}
                {matchedSkills.length === 0 && <Text type="secondary">Chưa có skills match</Text>}
              </div>

              <Text strong><AlertCircle size={16} /> Missing ({missingSkills.length})</Text>
              <div style={{ margin: '8px 0' }}>
                {missingSkills.map((skill, i) => (
                  <AntTag key={i} color="red">{skill}</AntTag>
                ))}
                {missingSkills.length === 0 && <Text type="secondary">🎉 Tất cả skills đều match!</Text>}
              </div>
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div>
                <Text strong><Lightbulb size={16} /> Gợi ý cải thiện</Text>
                <ul style={{ paddingLeft: 20, marginTop: 8 }}>
                  {suggestions.map((suggestion, i) => (
                    <li key={i}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* AI Fix toàn diện */}
            <Divider />
            <Button
              type="primary"
              block
              ghost
              onClick={handleFix}
              loading={fixLoading}
              icon={fixLoading ? <Loader2 className="spin" size={16} /> : <Bot size={16} />}
              style={{ borderColor: '#7c5cff', color: '#7c5cff' }}
            >
              {fixLoading ? 'Đang gửi lỗi ATS + job + CV cho AI...' : '✨ AI Fix toàn diện'}
            </Button>

            {fixLoading && (
              <div style={{ textAlign: 'center', padding: 12 }}>
                <Loader2 className="spin" size={26} color="#7c5cff" />
                <p>AI đang phân tích điểm thiếu và sửa CV...</p>
              </div>
            )}

            {!fixLoading && fixResult?.kind === 'message' && (
              <Alert
                type="info"
                showIcon
                message="Gợi ý từ AI"
                description={<pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{fixResult.text}</pre>}
              />
            )}

            {!fixLoading && fixResult?.kind === 'cv_json' && fixResult.cv && (
              <div style={{ marginTop: 12 }}>
                <Text type="secondary">{fixResult.text}</Text>
                <Divider style={{ margin: '12px 0 4px' }} />
                <Text strong>Chọn phần muốn áp dụng</Text>
                <List
                  size="small"
                  bordered
                  style={{ marginTop: 8 }}
                  dataSource={cvKeys}
                  renderItem={(key) => {
                    const value = (fixResult.cv as Record<string, unknown>)[key];
                    const count = Array.isArray(value) ? ` (${value.length} mục)` : '';
                    return (
                      <List.Item
                        onClick={() => toggleSection(key)}
                        style={{ cursor: 'pointer' }}
                      >
                        <Space>
                          {selectedSections.includes(key) ? (
                            <CheckSquare size={16} color="#7c5cff" />
                          ) : (
                            <Square size={16} color="#bbb" />
                          )}
                          <Text strong>{SECTION_LABELS[key] || key}{count}</Text>
                        </Space>
                      </List.Item>
                    );
                  }}
                />
                <div style={{ marginTop: 12 }}>
                  <Checkbox
                    checked={selectedSections.length === cvKeys.length && cvKeys.length > 0}
                    indeterminate={selectedSections.length > 0 && selectedSections.length < cvKeys.length}
                    onChange={(e) =>
                      setSelectedSections(e.target.checked ? [...cvKeys] : [])
                    }
                    style={{ marginBottom: 8 }}
                  >
                    Chọn tất cả
                  </Checkbox>
                  <Button type="primary" block icon={<CheckSquare size={16} />} onClick={handleImportFix}>
                    Import phần đã chọn ({selectedSections.length}/{cvKeys.length}) vào CV
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </Space>
    </Drawer>
  );
};
