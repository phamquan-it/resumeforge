// src/components/rules/AIRulesModal.tsx
// Modal quản lý "AI rules" — CRUD các quy tắc mà AI phải tuân theo khi hoàn thiện CV / fix ATS.
// Cho phép: thêm, sửa, xóa, bật/tắt từng rule và khôi phục mặc định.
import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import {
  Modal,
  Input,
  Button,
  Switch,
  Space,
  List,
  Typography,
  Empty,
  Tooltip,
  message,
} from 'antd';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  addRule,
  updateRule,
  removeRule,
  toggleRule,
  resetRules,
  type AIRule,
} from '../../store/slices/rulesSlice';

const { Text, Paragraph } = Typography;

interface AIRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIRulesModal: React.FC<AIRulesModalProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const rules = useAppSelector((state) => state.rules.rules);
  const activeCount = rules.filter((r) => r.enabled).length;

  // Form thêm mới.
  const [newContent, setNewContent] = useState('');
  // Rule đang được sửa.
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  // Reset form khi mở/đóng modal.
  React.useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNewContent('');
      setEditingId(null);
      setEditContent('');
    }
  }, [isOpen]);

  const handleAdd = () => {
    const content = newContent.trim();
    if (!content) {
      message.warning('Vui lòng nhập nội dung rule.');
      return;
    }
    dispatch(addRule(content));
    setNewContent('');
    message.success('✅ Đã thêm rule.');
  };

  const handleStartEdit = (rule: AIRule) => {
    setEditingId(rule.id);
    setEditContent(rule.content);
  };

  const handleSaveEdit = (id: string) => {
    const content = editContent.trim();
    if (!content) {
      message.warning('Nội dung rule không được để trống.');
      return;
    }
    dispatch(updateRule({ id, content }));
    setEditingId(null);
    setEditContent('');
    message.success('✅ Đã cập nhật rule.');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const handleDelete = (rule: AIRule) => {
    dispatch(removeRule(rule.id));
    if (editingId === rule.id) {
      setEditingId(null);
      setEditContent('');
    }
    message.info('Đã xóa rule.');
  };

  const handleReset = () => {
    dispatch(resetRules());
    message.info('Đã khôi phục rules mặc định.');
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={640}
      title={
        <Space>
          <SlidersHorizontal size={18} color="#4f6df5" />
          <span>Quản lý AI Rules</span>
        </Space>
      }
      footer={
        <Space>
          <Button onClick={onClose}>Đóng</Button>
        </Space>
      }
      destroyOnClose
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Những quy tắc này sẽ được AI tuân theo khi{' '}
          <Text strong>fix CV theo ATS</Text> và <Text strong>hoàn thiện CV</Text>.
          Ví dụ: <Text code>"nhấn mạnh sử dụng công cụ AI, kỹ năng hệ thống"</Text>.
          {' '}({activeCount}/{rules.length} rule đang bật)
        </Paragraph>

        {/* Form thêm mới */}
        <Space.Compact style={{ width: '100%' }}>
          <Input
            placeholder="Nhập rule mới, VD: Nhấn mạnh kỹ năng làm việc nhóm..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            onPressEnter={handleAdd}
            maxLength={400}
          />
          <Button type="primary" icon={<Plus size={16} />} onClick={handleAdd}>
            Thêm
          </Button>
        </Space.Compact>

        {/* Danh sách rules */}
        {rules.length === 0 ? (
          <Empty description="Chưa có rule nào. Thêm rule để AI gợi ý theo yêu cầu của bạn." />
        ) : (
          <List
            size="small"
            bordered
            dataSource={rules}
            renderItem={(rule) => (
              <List.Item
                style={{ padding: '8px 12px' }}
                actions={[
                  editingId === rule.id ? (
                    <Space key={`save-${rule.id}`}>
                      <Tooltip title="Lưu">
                        <Button
                          size="small"
                          type="text"
                          icon={<Check size={16} color="#16a34a" />}
                          onClick={() => handleSaveEdit(rule.id)}
                        />
                      </Tooltip>
                      <Tooltip title="Huỷ">
                        <Button
                          size="small"
                          type="text"
                          icon={<X size={16} color="#dc2626" />}
                          onClick={handleCancelEdit}
                        />
                      </Tooltip>
                    </Space>
                  ) : (
                    <Space key={`edit-${rule.id}`}>
                      <Tooltip title="Sửa">
                        <Button
                          size="small"
                          type="text"
                          icon={<Pencil size={15} color="#4f6df5" />}
                          onClick={() => handleStartEdit(rule)}
                        />
                      </Tooltip>
                      <Tooltip title="Xoá">
                        <Button
                          size="small"
                          type="text"
                          danger
                          icon={<Trash2 size={15} />}
                          onClick={() => handleDelete(rule)}
                        />
                      </Tooltip>
                    </Space>
                  ),
                ]}
              >
                <Space style={{ width: '100%' }}>
                  <Switch
                    size="small"
                    checked={rule.enabled}
                    onChange={() => dispatch(toggleRule(rule.id))}
                  />
                  {editingId === rule.id ? (
                    <Input
                      size="small"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      onPressEnter={() => handleSaveEdit(rule.id)}
                      autoFocus
                      style={{ flex: 1 }}
                    />
                  ) : (
                    <Paragraph
                      strong={rule.enabled}
                      style={{
                        margin: 0,
                        flex: 1,
                        color: rule.enabled ? undefined : '#aaa',
                        textDecoration: rule.enabled ? undefined : 'line-through',
                      }}
                    >
                      {rule.content}
                    </Paragraph>
                  )}
                </Space>
              </List.Item>
            )}
          />
        )}

        <div style={{ textAlign: 'right' }}>
          <Tooltip title="Khôi phục lại danh sách rules mặc định">
            <Button icon={<RotateCcw size={15} />} size="small" onClick={handleReset}>
              Khôi phục mặc định
            </Button>
          </Tooltip>
        </div>
      </div>
    </Modal>
  );
};

export default AIRulesModal;
