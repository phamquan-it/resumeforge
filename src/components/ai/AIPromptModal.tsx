// src/components/ai/AIPromptModal.tsx
// Popup AI assistant: nhập prompt, gửi schema + CV hiện tại (+ job active tùy chọn),
// nhận phản hồi từ fake API, review từng phần rồi import vào CV.
import React, { useEffect, useState } from 'react';
import { Bot, Send, Loader2, CheckSquare, Square, Sparkles, Download, FileText } from 'lucide-react';
import { Modal, Input, Button, Checkbox, Space, Tag, Alert, Typography, Divider, List, Upload, message } from 'antd';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import type { CVData } from '../../types';
import { setCVData } from '../../store/slices/cvSlice';
import {
  fakeAIAssist,
  buildSchemaDescription,
  type AIContext,
  type AIResponse,
} from '../../services/fakeAIService';
import { lenientImportCV } from '../../utils/importCV';
import { extractPdfText } from '../../utils/pdfText';

const { Text, Title } = Typography;

// Các section gợi ý (chip) cho prompt.
const QUICK_PROMPTS: { label: string; prompt: string }[] = [
  { label: 'Thêm skills phù hợp job', prompt: 'Thêm các kỹ năng phù hợp với công việc dựa trên job đang active để hoàn thiện mục kỹ năng CV.' },
  { label: 'Hoàn thiện tóm tắt', prompt: 'Hoàn thiện phần tóm tắt (summary) cho CV của tôi.' },
  { label: 'Gợi ý project từ JD', prompt: 'Gợi ý một vài project phù hợp từ mô tả công việc.' },
  { label: 'Cải thiện mục tiêu', prompt: 'Viết lại mục tiêu nghề nghiệp (objective) hấp dẫn hơn.' },
];

interface AIPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIPromptModal: React.FC<AIPromptModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const cvData = useAppSelector((state) => state.cv.data);
  const jobs = useAppSelector((state) => state.jobs.jobs);
  const selectedJobId = useAppSelector((state) => state.jobs.selectedJobId);
  const activeJob = jobs.find((j) => j.id === selectedJobId) || null;

  const [prompt, setPrompt] = useState('');
  const [sendJob, setSendJob] = useState(false);
  const [loading, setLoading] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);

  // Các section được chọn để import (mặc định chọn tất cả có trong phản hồi cv).
  const [selectedSections, setSelectedSections] = useState<string[]>([]);

  // Reset khi mở.
  useEffect(() => {
    if (isOpen) {
      // Reset form khi mở popup (setState trong effect có chủ đích để đồng bộ UI).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPrompt('');
      setSendJob(false);
      setResponse(null);
      setSelectedSections([]);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!prompt.trim()) return;
    await runAI(prompt);
  };

  const runAI = async (promptText: string) => {
    setLoading(true);
    setResponse(null);
    try {
      const context: AIContext = {
        schema: buildSchemaDescription(),
        currentCV: cvData,
        job: sendJob ? activeJob : undefined,
      };
      const res = await fakeAIAssist(promptText, context);
      setResponse(res);
      if (res.cv) {
        setSelectedSections(Object.keys(res.cv));
      }
    } catch (error) {
      console.error('AI request error:', error);
      setResponse({ kind: 'message', text: 'Có lỗi xảy ra khi gọi AI. Vui lòng thử lại!' });
    } finally {
      setLoading(false);
    }
  };

  // Import CV từ file PDF: trích text → gửi AI để lấy JSON → review-import.
  const handleImportPDF = async (file: File) => {
    setExtracting(true);
    try {
      const text = await extractPdfText(file);
      if (!text) {
        message.warning('Không trích được text từ PDF (có thể là bản scan ảnh).');
        return false;
      }
      // Nhét text PDF vào prompt kèm hướng dẫn cho AI.
      const aiPrompt = [
        'Đây là toàn bộ văn bản trích từ CV PDF của tôi. Hãy chuyển nó thành dữ liệu JSON đúng cấu trúc CV.',
        '',
        text,
        '',
        'Hãy trả về dữ liệu CV dưới dạng JSON theo schema đã cung cấp.',
      ].join('\n');
      setPrompt(aiPrompt);
      // Tự gửi luôn cho AI → hiện review panel.
      await runAI(aiPrompt);
    } catch (error) {
      console.error('PDF import error:', error);
      message.error('Không thể đọc file PDF. Vui lòng thử lại!');
    } finally {
      setExtracting(false);
    }
    return false;
  };

  // Import các section đã chọn (từ phản hồi cv) vào CV hiện tại.
  const handleImportSelected = () => {
    if (!response?.cv) return;
    const suffix = Date.now();
    const partial: Partial<CVData> = {};

    // Gán id mới/nhất quán cho từng item thiếu id.
    const withIds = <T extends object>(items: T[]): (T & { id: string })[] =>
      items.map((item, i) => {
        const existingId = (item as { id?: unknown }).id;
        return { ...item, id: typeof existingId === 'string' && existingId ? existingId : `ai-${suffix}-${i}` };
      });

    if (selectedSections.includes('summary') && typeof response.cv.summary === 'string') {
      partial.summary = response.cv.summary;
    }
    if (selectedSections.includes('objective') && typeof response.cv.objective === 'string') {
      partial.objective = response.cv.objective;
    }
    if (selectedSections.includes('personalInfo') && response.cv.personalInfo) {
      partial.personalInfo = { ...cvData.personalInfo, ...response.cv.personalInfo };
    }
    if (selectedSections.includes('skills') && Array.isArray(response.cv.skills)) {
      partial.skills = withIds(response.cv.skills as object[]) as unknown as CVData['skills'];
    }
    if (selectedSections.includes('projects') && Array.isArray(response.cv.projects)) {
      partial.projects = withIds(response.cv.projects as object[]) as unknown as CVData['projects'];
    }
    if (selectedSections.includes('education') && Array.isArray(response.cv.education)) {
      partial.education = withIds(response.cv.education as object[]) as unknown as CVData['education'];
    }
    if (selectedSections.includes('experience') && Array.isArray(response.cv.experience)) {
      partial.experience = withIds(response.cv.experience as object[]) as unknown as CVData['experience'];
    }

    // Merge lenient với CV hiện tại → an toàn, chỉ nhận dữ liệu khớp.
    const merged = { ...cvData, ...partial } as CVData;
    const result = lenientImportCV(merged, cvData);
    dispatch(setCVData(result.data));

    onClose();
  };

  const toggleSection = (key: string) => {
    setSelectedSections((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const sectionLabel: Record<string, string> = {
    personalInfo: 'Thông tin cá nhân',
    summary: 'Tóm tắt',
    objective: 'Mục tiêu',
    education: 'Học vấn',
    experience: 'Kinh nghiệm',
    skills: 'Kỹ năng',
    projects: 'Dự án',
    certifications: 'Chứng chỉ',
    awards: 'Danh hiệu',
    languages: 'Ngôn ngữ',
    hobbies: 'Sở thích',
  };

  const cvSectionKeys = response?.cv ? Object.keys(response.cv) : [];

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={720}
      title={
        <Space>
          <Bot size={20} color="#4f6df5" />
          <span>AI Assistant — Hoàn thiện CV</span>
        </Space>
      }
      footer={
        response?.kind === 'cv_json' && response.cv ? (
          <Space>
            <Button onClick={onClose}>Đóng</Button>
            <Button type="primary" icon={<CheckSquare size={16} />} onClick={handleImportSelected}>
              Import phần đã chọn ({selectedSections.length}/{cvSectionKeys.length})
            </Button>
          </Space>
        ) : (
          <Button onClick={onClose}>Đóng</Button>
        )
      }
      destroyOnClose
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Prompt mẫu nhanh */}
        <Space wrap size={[6, 6]}>
          {QUICK_PROMPTS.map((q) => (
            <Tag
              key={q.label}
              color="geekblue"
              style={{ cursor: 'pointer', fontSize: 12 }}
              onClick={() => {
                setPrompt(q.prompt);
                setSendJob(true);
              }}
            >
              <Sparkles size={12} /> {q.label}
            </Tag>
          ))}
        </Space>

        {/* Textarea prompt */}
        <Input.TextArea
          placeholder="Nhập yêu cầu của bạn... VD: Thêm skills phù hợp job đang active"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
        />

        {/* Checkbox job active */}
        <div>
          <Checkbox
            checked={sendJob}
            onChange={(e) => setSendJob(e.target.checked)}
            disabled={!activeJob}
          >
            <span>Gửi kèm thông tin job đang active</span>
            {activeJob ? (
              <Tag color="blue" style={{ marginLeft: 8 }}>
                {activeJob.title} — {activeJob.company}
              </Tag>
            ) : (
              <Tag style={{ marginLeft: 8 }}>Chưa có job active</Tag>
            )}
          </Checkbox>
        </div>

        <Space style={{ width: '100%' }}>
          <Upload
            accept=".pdf,application/pdf"
            showUploadList={false}
            beforeUpload={handleImportPDF}
            disabled={loading || extracting}
          >
            <Button icon={extracting ? <Loader2 className="spin" size={16} /> : <FileText size={16} />} loading={extracting} disabled={loading}>
              {extracting ? 'Đang đọc PDF...' : 'Import PDF'}
            </Button>
          </Upload>
          <Button
            type="primary"
            block
            icon={loading ? <Loader2 className="spin" size={16} /> : <Send size={16} />}
            onClick={handleSend}
            loading={loading}
            disabled={!prompt.trim()}
          >
            {loading ? 'Đang xử lý...' : 'Gửi cho AI'}
          </Button>
        </Space>

        <Divider style={{ margin: '4px 0' }} />

        {/* Phản hồi */}
        {loading && (
          <div style={{ textAlign: 'center', padding: 12 }}>
            <Loader2 className="spin" size={28} />
            <p>AI đang phân tích...</p>
          </div>
        )}

        {!loading && response?.kind === 'message' && (
          <Alert
            type="info"
            showIcon
            message="Gợi ý từ AI"
            description={<pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{response.text}</pre>}
          />
        )}

        {!loading && response?.kind === 'cv_json' && response.cv && (
          <div>
            <Text type="secondary">{response.text}</Text>
            <Title level={5} style={{ marginTop: 12 }}>Review phần gợi ý</Title>
            <List
              size="small"
              bordered
              dataSource={cvSectionKeys}
              renderItem={(key) => {
                const value = (response.cv as Record<string, unknown>)[key];
                const count = Array.isArray(value) ? ` (${value.length} mục)` : '';
                return (
                  <List.Item
                    onClick={() => toggleSection(key)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Space>
                      {selectedSections.includes(key) ? (
                        <CheckSquare size={16} color="#4f6df5" />
                      ) : (
                        <Square size={16} color="#bbb" />
                      )}
                      <Text strong>{sectionLabel[key] || key}{count}</Text>
                    </Space>
                  </List.Item>
                );
              }}
            />
            <div style={{ marginTop: 12 }}>
              <Button type="primary" icon={<Download size={16} />} onClick={handleImportSelected}>
                Import phần đã chọn vào CV
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default AIPromptModal;
