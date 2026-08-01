// src/components/AboutModal.tsx
// Popup "Về tôi": hiển thị thông tin về dự án (CV Creator Pro) và tác giả tạo ra.
import React from 'react';
import { Modal, Space, Tag, Typography, Divider } from 'antd';
import { FileText, Sparkles, Heart, Globe, AtSign, User } from 'lucide-react';

const { Title, Text, Paragraph } = Typography;

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Thông tin tác giả — chỉnh sửa tại đây nếu cần.
const AUTHOR = {
  name: 'phamquan-it', // tên tác giả / GitHub
  role: 'Developer',
  email: '', // VD: 'you@example.com'
  github: '', // VD: 'https://github.com/phamquan-it'
};

// Các tính năng chính của dự án.
const FEATURES = [
  'Tạo CV thông minh với sự hỗ trợ của AI',
  'Nhiều mẫu thiết kế chuyên nghiệp (8+ mẫu)',
  'Kiểm tra mức độ tương thích ATS',
  'Xuất PDF chỉ với một cú nhấp chuột',
  'Custom layout — chọn grid & style, lưu làm mẫu',
  'Import/Export CV, Gửi email, Job Board',
];

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={520}
      title={
        <Space>
          <FileText size={20} color="#4f6df5" />
          <span>Về dự án</span>
        </Space>
      }
      footer={null}
      destroyOnClose
    >
      <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
        <div
          style={{
            width: 64,
            height: 64,
            margin: '0 auto 12px',
            borderRadius: 18,
            background: 'linear-gradient(135deg, #4f46e5, #7c5cff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FileText color="#fff" size={34} />
        </div>
        <Title level={4} style={{ marginBottom: 4 }}>CV Creator Pro</Title>
        <Text type="secondary">Tạo CV thông minh với AI Templates</Text>
        <div style={{ marginTop: 8 }}>
          <Tag color="blue" icon={<Sparkles size={12} />}>AI</Tag>
          <Tag color="green">ATS Check</Tag>
          <Tag color="purple">8+ Templates</Tag>
        </div>
      </div>

      <Divider />

      <Paragraph type="secondary" style={{ textAlign: 'center', marginBottom: 16 }}>
        Ứng dụng xây dựng hồ sơ cá nhân chuyên nghiệp: giúp bạn soạn CV nhanh chóng,
        tối ưu nội dung theo yêu cầu công việc, kiểm tra mức độ phù hợp với ATS và
        xuất bản dưới dạng PDF chuẩn đẹp.
      </Paragraph>

      {/* Tính năng */}
      <Text strong style={{ display: 'block', marginBottom: 8 }}>✨ Tính năng nổi bật</Text>
      <ul style={{ paddingLeft: 20, margin: '0 0 16px' }}>
        {FEATURES.map((f, i) => (
          <li key={i} style={{ marginBottom: 4 }}>{f}</li>
        ))}
      </ul>

      <Divider />

      {/* Tác giả */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: 12,
          borderRadius: 12,
          background: '#f6f7fb',
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #7c5cff, #4f6df5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <User size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <Text strong style={{ fontSize: 15, display: 'block' }}>
            {AUTHOR.name}
          </Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{AUTHOR.role}</Text>
        </div>
        <Space size={4}>
          {AUTHOR.github && (
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              style={{ color: '#555', fontSize: 20 }}
            >
              <Globe size={20} />
            </a>
          )}
          {AUTHOR.email && (
            <a href={`mailto:${AUTHOR.email}`} title="Email" style={{ color: '#555', fontSize: 20 }}>
              <AtSign size={20} />
            </a>
          )}
        </Space>
      </div>

      <div style={{ textAlign: 'center', marginTop: 16, color: '#999', fontSize: 12 }}>
        <Heart size={12} color="#ef4444" style={{ verticalAlign: 'middle' }} /> Made with care by {AUTHOR.name}
      </div>
    </Modal>
  );
};

export default AboutModal;
