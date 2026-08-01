import React, { useState, useEffect, useRef } from 'react';
import type { InputRef } from 'antd';
import { Sparkles, Send, Briefcase, Eye, Download, Mail } from 'lucide-react';
import { Modal, Input, Button, Alert, Space, Tag } from 'antd';
import { useAppDispatch } from '../store/hooks';
import { setSelectedJob, setObjective, setSummary, setTitle, setSkills } from '../store/slices/cvSlice';
import { generateContent } from '../utils/generateContent';
import jobProfiles from '../data/jobProfiles';

interface CommandPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onPreview?: () => void;
  onExport?: () => void;
  onEmail?: () => void;
  onOpenAI?: () => void;
}

interface CommandResult {
  type: 'success' | 'error' | 'info';
  message: string;
  details?: string;
}

export const CommandPopup: React.FC<CommandPopupProps> = ({
  isOpen,
  onClose,
  onPreview,
  onExport,
  onEmail,
  onOpenAI
}) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<CommandResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const dispatch = useAppDispatch();

  // Auto focus + reset khi mở
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResult(null);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInput('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Xử lý command
  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setIsProcessing(true);
    const parts = trimmed.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // eslint-disable-next-line no-useless-assignment
    let resultData: CommandResult = { type: 'info', message: '' };

    switch (command) {
      case 'create-cv':
      case 'create':
        resultData = handleCreateCV(args);
        break;

      case 'template':
      case 't':
        resultData = handleSetTemplate(args);
        break;

      case 'job':
      case 'j':
        resultData = handleSetJob(args);
        break;

      case 'preview':
      case 'p':
        resultData = { type: 'success', message: '👁️ Đang mở xem trước CV...' };
        if (onPreview) onPreview();
        break;

      case 'export':
      case 'e':
        resultData = { type: 'success', message: '📄 Đang xuất CV...' };
        if (onExport) onExport();
        break;

      case 'email':
      case 'm':
        resultData = { type: 'success', message: '📧 Đang mở gửi email...' };
        if (onEmail) onEmail();
        break;

      case 'ai':
      case 'ask-ai':
        resultData = { type: 'success', message: '🤖 Đang mở AI Assistant...' };
        if (onOpenAI) onOpenAI();
        break;

      case 'clear':
        setResult(null);
        setInput('');
        setIsProcessing(false);
        return;

      case 'help':
      case 'h':
      case '?':
        resultData = {
          type: 'info',
          message: '📋 Các lệnh có sẵn:',
          details: `
create-cv <jobId> [template=modern]
→ Tạo CV với vị trí công việc
VD: create-cv frontend template=modern

job <jobId>
→ Chọn vị trí công việc
VD: job frontend

template <templateId>
→ Chọn mẫu thiết kế
VD: template modern

preview | p
→ Xem trước CV

export | e
→ Xuất PDF

email | m
→ Gửi email

ai | ask-ai
→ Mở AI Assistant hoàn thiện CV

clear
→ Xóa kết quả

help | h | ?
→ Hiển thị hướng dẫn này
          `
        };
        break;

      default:
        resultData = {
          type: 'error',
          message: `❌ Lệnh "${command}" không hợp lệ`,
          details: `Gõ "help" để xem danh sách lệnh.`
        };
    }

    setResult(resultData);
    setIsProcessing(false);
    setInput('');
  };

  // Xử lý create-cv
  const handleCreateCV = (args: string[]): CommandResult => {
    let jobId = '';
    let templateId = 'minimal2col';

    args.forEach(arg => {
      if (arg.startsWith('template=')) {
        templateId = arg.split('=')[1];
      } else if (!arg.includes('=')) {
        jobId = arg;
      }
    });

    if (!jobId && args.length > 0) {
      const firstArg = args[0];
      if (!firstArg.includes('=')) {
        jobId = firstArg;
      }
    }

    if (!jobId) {
      return {
        type: 'error',
        message: '❌ Thiếu vị trí công việc',
        details: 'VD: create-cv frontend template=modern'
      };
    }

    const job = jobProfiles.find(j => j.id === jobId);
    if (!job) {
      return {
        type: 'error',
        message: `❌ Không tìm thấy "${jobId}"`,
        details: `Các vị trí: ${jobProfiles.map(j => j.id).join(', ')}`
      };
    }

    const content = generateContent(jobId);
    dispatch(setSelectedJob(jobId));
    dispatch(setObjective(content.objective));
    dispatch(setSummary(content.summary));
    dispatch(setTitle(job.title));
    dispatch(setSkills(content.skills.map((name, index) => ({
      id: `skill-${Date.now()}-${index}`,
      name: name,
      level: Math.floor(Math.random() * 3) + 3,
    }))));

    return {
      type: 'success',
      message: `✅ Đã tạo CV cho vị trí ${job.icon} ${job.title}`,
      details: `
🎨 Template: ${templateId}
📚 ${content.skills.slice(0, 5).join(', ')}${content.skills.length > 5 ? ` +${content.skills.length - 5} kỹ năng khác` : ''}
💡 Tip: Dùng "preview" để xem trước
      `
    };
  };

  // Xử lý set-template
  const handleSetTemplate = (args: string[]): CommandResult => {
    const templateId = args[0];
    if (!templateId) {
      return {
        type: 'error',
        message: '❌ Thiếu tên template',
        details: 'VD: template modern'
      };
    }

    const validTemplates = ['minimal2col', 'rotterdam', 'mau72', 'greenTimeline', 'charcoalCream', 'orangeRight'];
    if (!validTemplates.includes(templateId)) {
      return {
        type: 'error',
        message: `❌ Template "${templateId}" không hợp lệ`,
        details: `Các template: ${validTemplates.join(', ')}`
      };
    }

    return {
      type: 'success',
      message: `🎨 Đã chọn template: ${templateId}`
    };
  };

  // Xử lý set-job
  const handleSetJob = (args: string[]): CommandResult => {
    const jobId = args[0];
    if (!jobId) {
      return {
        type: 'error',
        message: '❌ Thiếu vị trí công việc',
        details: 'VD: job frontend'
      };
    }

    const job = jobProfiles.find(j => j.id === jobId);
    if (!job) {
      return {
        type: 'error',
        message: `❌ Không tìm thấy "${jobId}"`,
        details: `Các vị trí: ${jobProfiles.map(j => j.id).join(', ')}`
      };
    }

    dispatch(setSelectedJob(jobId));

    return {
      type: 'success',
      message: `💼 Đã chọn: ${job.icon} ${job.title}`,
      details: `Công nghệ: ${job.technologies.slice(0, 4).join(', ')}`
    };
  };

  // Quick actions
  const quickActions = [
    { icon: <Briefcase size={16} />, label: 'Frontend', command: 'create-cv frontend' },
    { icon: <Briefcase size={16} />, label: 'Backend', command: 'create-cv backend' },
    { icon: <Briefcase size={16} />, label: 'Fullstack', command: 'create-cv fullstack' },
    { icon: <Eye size={16} />, label: 'Preview', command: 'preview' },
    { icon: <Download size={16} />, label: 'Export', command: 'export' },
    { icon: <Mail size={16} />, label: 'Email', command: 'email' },
  ];

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      footer={null}
      title={
        <Space>
          <Sparkles size={18} />
          Quick Command
        </Space>
      }
      destroyOnClose
    >
      <Input
        ref={inputRef}
        prefix="⚡"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onPressEnter={() => executeCommand(input)}
        placeholder="Nhập lệnh... (VD: create-cv frontend)"
        disabled={isProcessing}
        suffix={
          <Button
            size="small"
            type="text"
            icon={<Send size={16} />}
            onClick={() => executeCommand(input)}
            disabled={isProcessing || !input.trim()}
          />
        }
      />

      {/* Quick Actions */}
      <Space wrap style={{ marginTop: 16 }}>
        <span>⚡ Nhanh:</span>
        {quickActions.map((action, index) => (
          <Tag
            key={index}
            color="blue"
            icon={action.icon}
            style={{ cursor: 'pointer', padding: '4px 8px' }}
            onClick={() => executeCommand(action.command)}
          >
            {action.label}
          </Tag>
        ))}
      </Space>

      {/* Result */}
      {result && (
        <Alert
          style={{ marginTop: 16 }}
          type={result.type === 'error' ? 'error' : result.type === 'success' ? 'success' : 'info'}
          message={result.message}
          description={result.details}
          showIcon
        />
      )}

      <Space style={{ marginTop: 16 }}>
        <span>💡 Gõ <code>help</code> để xem hướng dẫn</span>
        <span><code>Esc</code> để đóng</span>
      </Space>
    </Modal>
  );
};

export default CommandPopup;
