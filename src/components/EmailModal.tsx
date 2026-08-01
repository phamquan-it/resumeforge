// src/components/EmailModal.tsx
import React, { useState } from 'react';
import { User, Mail, FileText, Download, Sparkles, Loader2 } from 'lucide-react';
import { Modal, Form, Input, Button, Alert, Space, Result, Tag, Select } from 'antd';
import type { CVData } from '../types';
import type { SavedJob } from '../store/slices/jobSlice';
import { EmailService } from '../services/emailService';
import { generateCoverEmail } from '../services/cohereAIService';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvData: CVData;
  pdfBlob?: Blob;
  activeJob?: SavedJob | null;
}

export const EmailModal: React.FC<EmailModalProps> = ({
  isOpen,
  onClose,
  cvData,
  pdfBlob,
  activeJob,
}) => {
  const [form] = Form.useForm();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [language, setLanguage] = useState('Vietnamese');

  const emailService = EmailService.getInstance();

  const languageOptions = [
    { value: 'Vietnamese', label: '🇻🇳 Tiếng Việt' },
    { value: 'English', label: '🇬🇧 English' },
    { value: '日本語', label: '🇯🇵 日本語' },
    { value: '한국어', label: '🇰🇷 한국어' },
    { value: '简体中文', label: '🇨🇳 简体中文' },
    { value: 'Deutsch', label: '🇩🇪 Deutsch' },
    { value: 'Français', label: '🇫🇷 Français' },
    { value: 'Español', label: '🇪🇸 Español' },
  ];

  const handleSubmit = (values: { to: string; cc?: string; subject: string; message: string }) => {
    setError(null);

    if (!values.to) {
      setError('Vui lòng nhập địa chỉ email người nhận!');
      return;
    }

    try {
      const emailData = {
        to: values.to,
        cc: values.cc || undefined,
        subject: values.subject,
        message: values.message,
        cvData: cvData,
      };

      // Mở Gmail compose (tab mới) với to/cc/su/body đã điền sẵn.
      // Lưu ý: Gmail compose chỉ soạn sẵn email — người dùng tự bấm Gửi trong Gmail.
      emailService.sendEmail(emailData);

      setSentTo(values.to);
      setSuccess(true);
      form.resetFields();
    } catch (err) {
      console.error('Send email error:', err);
      setError('Không thể mở Gmail. Vui lòng thử lại!');
    }
  };

  // AI soạn nội dung email xin việc dựa trên active job + dữ liệu CV.
  const handleAIGenerate = async () => {
    setError(null);
    setAiLoading(true);
    try {
      const result = await generateCoverEmail({
        jobName: activeJob?.title || '',
        company: activeJob?.company || '',
        candidateName: cvData.personalInfo.fullName || '',
        skills: cvData.skills.map((s) => s.name),
        summary: cvData.summary || activeJob?.description.slice(0, 300) || '',
        language,
      });
      form.setFieldsValue({ subject: result.subject, message: result.body });
      if (!activeJob) {
        // Thông báo nhẹ nếu không có job active.
      }
    } catch (error) {
      console.error('AI generate email error:', error);
      setError('Không thể soạn email bằng AI. Vui lòng kiểm tra kết nối/key và thử lại!');
    } finally {
      setAiLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `CV_${cvData.personalInfo.fullName || 'MyCV'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      title={
        <Space>
          <Mail size={20} />
          Gửi CV qua Email
        </Space>
      }
      footer={null}
      destroyOnClose
    >
      {success ? (
        <Result
          status="success"
          title="Đã mở Gmail soạn email"
          subTitle={`Gmail đã mở trong tab mới với email ${sentTo}. Vui lòng bấm "Gửi" trong Gmail để hoàn tất.`}
          extra={
            <Button type="primary" onClick={onClose}>
              Đóng
            </Button>
          }
        />
      ) : (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            subject: `CV - ${cvData.personalInfo.fullName || 'Ứng viên'}`,
            message: `Kính gửi anh/chị,

Tôi xin gửi CV của tôi để anh/chị xem xét.

Tôi rất mong có cơ hội được làm việc và đóng góp tại công ty của anh/chị.

Trân trọng,
${cvData.personalInfo.fullName || 'Ứng viên'}

---
📎 Hãy tải file CV PDF và đính kèm vào email này trước khi gửi.
   (File CV: CV_${cvData.personalInfo.fullName || 'Ung-vien'}.pdf)`,
          }}
        >
          <Form.Item
            name="to"
            label={
              <Space size={4}>
                <User size={14} />
                Email người nhận <span style={{ color: '#ff4d4f' }}>*</span>
              </Space>
            }
            rules={[{ required: true, message: 'Vui lòng nhập email người nhận' }]}
          >
            <Input placeholder="example@email.com" type="email" />
          </Form.Item>

          <Form.Item
            name="cc"
            label={
              <Space size={4}>
                <User size={14} />
                CC (tùy chọn)
              </Space>
            }
          >
            <Input placeholder="cc@email.com" type="email" />
          </Form.Item>

          <Form.Item
            name="subject"
            label={
              <Space size={4}>
                <Mail size={14} />
                Tiêu đề
              </Space>
            }
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <Input placeholder="Tiêu đề email" />
          </Form.Item>

          <Form.Item
            name="message"
            label={
              <Space size={4}>
                <FileText size={14} />
                Nội dung
              </Space>
            }
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <Input.TextArea placeholder="Nội dung email..." rows={6} />
          </Form.Item>

          {/* AI soạn email từ active job + CV */}
          <Space style={{ marginBottom: 12 }} wrap>
            <Select
              value={language}
              onChange={setLanguage}
              options={languageOptions}
              style={{ width: 160 }}
              placeholder="Ngôn ngữ soạn thư"
            />
            <Button
              icon={aiLoading ? <Loader2 className="spin" size={16} /> : <Sparkles size={16} />}
              onClick={handleAIGenerate}
              loading={aiLoading}
              disabled={!cvData.personalInfo.fullName}
            >
              {aiLoading ? 'Đang soạn...' : '✨ Soạn email bằng AI'}
            </Button>
            {activeJob ? (
              <Tag color="blue">
                Job: {activeJob.title} — {activeJob.company}
              </Tag>
            ) : (
              <Tag>Chưa chọn job active (AI sẽ soạn theo CV chung)</Tag>
            )}
          </Space>

          <Alert
            type="info"
            showIcon
            message={
              <Space direction="vertical" size={0}>
                <span>📎 Gmail không tự đính kèm file. Vui lòng tải CV PDF và đính kèm vào email trước khi gửi.</span>
                <span style={{ fontSize: 12, opacity: 0.8 }}>
                  CV: {cvData.personalInfo.fullName || 'Ung-vien'}.pdf
                </span>
              </Space>
            }
            action={
              pdfBlob ? (
                <Button type="primary" size="small" icon={<Download size={14} />} onClick={handleDownloadPDF}>
                  Tải CV PDF
                </Button>
              ) : undefined
            }
          />

          {error && (
            <Alert type="error" showIcon message={error} style={{ marginTop: 12 }} />
          )}

          <div style={{ marginTop: 16, textAlign: 'right' }}>
            <Space>
              <Button onClick={onClose}>
                Hủy
              </Button>
              <Button type="primary" htmlType="submit" icon={<Mail size={16} />}>
                Gửi CV
              </Button>
            </Space>
          </div>
        </Form>
      )}
    </Modal>
  );
};
