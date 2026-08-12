// src/components/TemplateSelector.tsx
import React, { useState } from 'react';
import { Modal, Row, Col, Card, Tag, Button, Space, Typography, Input, message } from 'antd';
import { Plus, Trash2 } from 'lucide-react';
import {
  templates,
  cvColorPresets,
  customLayoutStyles,
  customGridLabels,
  type TemplateType,
  type CVThemeColors,
  type CustomGrid,
  type CustomStyleId,
  type CustomLayoutConfig,
} from '../../types/template.types';

const { Text } = Typography;

interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onSelect: (template: TemplateType) => void;
  onClose: () => void;
  colors?: CVThemeColors | null;
  onColorChange?: (colors: { primary: string; accent: string } | null) => void;
  // Custom layout
  customLayouts: CustomLayoutConfig[];
  activeCustomId?: string | null;
  onSelectCustom: (layout: CustomLayoutConfig) => void;
  onSaveCustom: (layout: Omit<CustomLayoutConfig, 'id'>) => void;
  onDeleteCustom: (id: string) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplate,
  onSelect,
  onClose,
  colors,
  onColorChange,
  customLayouts,
  activeCustomId,
  onSelectCustom,
  onSaveCustom,
  onDeleteCustom,
}) => {
  const [primaryDraft, setPrimaryDraft] = useState<string>(
    colors?.primary ?? ''
  );
  const [accentDraft, setAccentDraft] = useState<string>(colors?.accent ?? '');
  // State cho Custom Layout
  const [grid, setGrid] = useState<CustomGrid>('two-left');
  const [styleId, setStyleId] = useState<CustomStyleId>('clean');
  const [layoutName, setLayoutName] = useState('');

  const handleSelect = (templateId: TemplateType) => {
    onSelect(templateId);
    onClose();
  };

  const applyColor = (primary: string, accent: string) => {
    setPrimaryDraft(primary);
    setAccentDraft(accent);
    onColorChange?.({ primary, accent });
  };

  const applyCustom = () => {
    const p = primaryDraft.trim() || '#000000';
    const a = accentDraft.trim() || '#e8721e';
    applyColor(p, a);
  };

  const resetColor = () => {
    setPrimaryDraft('');
    setAccentDraft('');
    onColorChange?.(null);
  };

  const handleSaveCustom = () => {
    const name = layoutName.trim();
    if (!name) {
      message.warning('Vui lòng đặt tên cho mẫu!');
      return;
    }
    onSaveCustom({ name, grid, style: styleId });
    setLayoutName('');
    message.success(`Đã lưu mẫu custom "${name}"`);
  };

  const layoutLabels: Record<string, string> = {
    'minimal2col': '📊 2 cột bất đối xứng',
    'rotterdam': '📰 Editorial 2 cột',
    'greenTimeline': '🌿 2 cột bất đối xứng',
    'charcoalCream': '🧡 2 cột, header ngang',
    'orangeRight': '🟠 2 cột lệch phải',
    'classic': '📜 Editorial 2 cột',
    'emily': '💼 Navy & Gold 2 cột',
    'navyColumn': '🌿 Navy Right Column 2 cột',
    'pastelFrame': '🖼️ Pastel Frame 2 cột',
  };

  return (
    <Modal
      open
      onCancel={onClose}
      width={900}
      title="Chọn mẫu thiết kế"
      footer={
        <Space>
          <Button onClick={onClose}>Hủy</Button>
          <Button type="primary" onClick={() => { onSelect(selectedTemplate); onClose(); }}>
            Áp dụng
          </Button>
        </Space>
      }
      destroyOnClose
    >
      <p style={{ marginBottom: 16 }}>
        Chọn một mẫu thiết kế phù hợp với phong cách của bạn
      </p>

      {/* ===== CHỈNH MÀU SẮC CV ===== */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Text strong style={{ display: 'block', marginBottom: 8 }}>
          🎨 Màu sắc CV (màu chính • màu nhấn)
        </Text>

        {/* Preset swatches */}
        <Space wrap size={[8, 8]} style={{ marginBottom: 10 }}>
          {cvColorPresets.map((preset) => {
            const isActive =
              colors?.primary === preset.primary && colors?.accent === preset.accent;
            return (
              <Space
                key={preset.id}
                size={4}
                onClick={() => applyColor(preset.primary, preset.accent)}
                style={{
                  cursor: 'pointer',
                  padding: '4px 8px',
                  border: `2px solid ${isActive ? '#1677ff' : '#f0f0f0'}`,
                  borderRadius: 6,
                  background: '#fff',
                }}
                title={preset.name}
              >
                <span
                  style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, backgroundColor: preset.primary }}
                />
                <span
                  style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, backgroundColor: preset.accent }}
                />
                <Text style={{ fontSize: 11 }}>{preset.name}</Text>
              </Space>
            );
          })}
          <Button size="small" type="text" onClick={resetColor}>
            Mặc định template
          </Button>
        </Space>

        {/* Custom hex */}
        <Space wrap size={8}>
          <Input
            placeholder="Màu chính (hex)"
            size="small"
            value={primaryDraft}
            onChange={(e) => setPrimaryDraft(e.target.value)}
            style={{ width: 150 }}
            prefix={
              <span
                style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, backgroundColor: primaryDraft || '#ccc' }}
              />
            }
          />
          <Input
            placeholder="Màu nhấn (hex)"
            size="small"
            value={accentDraft}
            onChange={(e) => setAccentDraft(e.target.value)}
            style={{ width: 150 }}
            prefix={
              <span
                style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, backgroundColor: accentDraft || '#ccc' }}
              />
            }
          />
          <Button size="small" onClick={applyCustom}>
            Áp dụng màu tùy chỉnh
          </Button>
          {colors && (
            <Text type="secondary" style={{ fontSize: 11 }}>
              Đang áp dụng: {colors.primary} / {colors.accent}
            </Text>
          )}
        </Space>
      </Card>

      {/* ===== CUSTOM LAYOUT (grid + style) ===== */}
      <Card size="small" style={{ marginBottom: 16 }}>
        <Text strong style={{ display: 'block', marginBottom: 8 }}>
          🧩 Custom Layout — chọn grid & style, lưu làm mẫu
        </Text>

        {/* Grid picker */}
        <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>
          Bố cục (grid)
        </Text>
        <Space wrap size={[8, 8]} style={{ marginBottom: 12 }}>
          {(Object.keys(customGridLabels) as CustomGrid[]).map((g) => (
            <Tag
              key={g}
              color={grid === g ? 'geekblue' : 'default'}
              style={{ cursor: 'pointer', padding: '4px 10px' }}
              onClick={() => setGrid(g)}
            >
              {customGridLabels[g]}
            </Tag>
          ))}
        </Space>

        {/* Style picker */}
        <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>
          Phong cách (style)
        </Text>
        <Space wrap size={[8, 8]} style={{ marginBottom: 12 }}>
          {customLayoutStyles.map((st) => (
            <Space
              key={st.id}
              size={4}
              onClick={() => setStyleId(st.id)}
              style={{
                cursor: 'pointer',
                padding: '4px 8px',
                border: `2px solid ${styleId === st.id ? '#1677ff' : '#f0f0f0'}`,
                borderRadius: 6,
                background: '#fff',
              }}
            >
              <span
                style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, backgroundColor: st.accent }}
              />
              <Text style={{ fontSize: 11 }}>{st.name}</Text>
            </Space>
          ))}
        </Space>

        {/* Name + Save */}
        <Space wrap size={8} style={{ marginBottom: 12 }}>
          <Input
            placeholder="Tên mẫu (VD: Layout 2 cột sạch)"
            size="small"
            value={layoutName}
            onChange={(e) => setLayoutName(e.target.value)}
            style={{ width: 240 }}
            onPressEnter={handleSaveCustom}
          />
          <Button size="small" type="primary" icon={<Plus size={14} />} onClick={handleSaveCustom}>
            Lưu mẫu
          </Button>
        </Space>

        {/* Saved custom layouts */}
        {customLayouts.length > 0 && (
          <>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 6 }}>
              Mẫu custom đã lưu
            </Text>
            <Row gutter={[12, 12]}>
              {customLayouts.map((layout) => {
                const st = customLayoutStyles.find((s) => s.id === layout.style) || customLayoutStyles[0];
                const isActive = activeCustomId === layout.id;
                return (
                  <Col xs={12} sm={8} md={6} key={layout.id}>
                    <Card
                      hoverable
                      size="small"
                      bordered
                      onClick={() => onSelectCustom(layout)}
                      style={{ border: `2px solid ${isActive ? '#1677ff' : '#f0f0f0'}` }}
                      actions={[
                        isActive ? (
                          <Tag color="blue" key="active">✓ Đang dùng</Tag>
                        ) : (
                          <Tag key="use" color="geekblue">Dùng</Tag>
                        ),
                        <Tag
                          key="del"
                          color="error"
                          icon={<Trash2 size={12} />}
                          style={{ cursor: 'pointer' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCustom(layout.id);
                          }}
                        >
                          Xóa
                        </Tag>,
                      ]}
                    >
                      <div
                        style={{
                          height: 54,
                          borderRadius: 6,
                          border: `1px solid ${st.rounded ? '#e5e7eb' : '#d1d5db'}`,
                          overflow: 'hidden',
                          marginBottom: 8,
                          display: 'flex',
                        }}
                      >
                        {/* Mini preview theo grid */}
                        {gridHasSidebar(layout.grid) && (
                          <div style={{ width: '32%', backgroundColor: '#f0f1f4', padding: 6 }}>
                            <div style={{ height: 6, backgroundColor: st.accent, borderRadius: 2, marginBottom: 4, width: '80%' }} />
                            <div style={{ height: 4, backgroundColor: '#e0e2e8', borderRadius: 2, marginBottom: 3 }} />
                            <div style={{ height: 4, backgroundColor: '#e0e2e8', borderRadius: 2, marginBottom: 3 }} />
                            <div style={{ height: 4, backgroundColor: '#e0e2e8', borderRadius: 2 }} />
                          </div>
                        )}
                        <div style={{ flex: 1, padding: 6 }}>
                          {/* Sidebar right cho two-right: để trống bên phải */}
                          {layout.grid === 'two-right' && (
                            <div style={{ flex: 1 }} />
                          )}
                          <div style={{ height: 7, backgroundColor: st.accent, borderRadius: 2, marginBottom: 5, width: '70%' }} />
                          <div style={{ height: 4, backgroundColor: '#e0e2e8', borderRadius: 2, marginBottom: 3, width: '90%' }} />
                          <div style={{ height: 4, backgroundColor: '#e0e2e8', borderRadius: 2, width: '60%' }} />
                        </div>
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>
                        🧩 {layout.name}
                      </div>
                      <div style={{ fontSize: 11, color: '#888' }}>
                        {customGridLabels[layout.grid]} • {st.name}
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </>
        )}
      </Card>

      <Row gutter={[16, 16]}>
        {templates.map((template) => {
          const isSelected = selectedTemplate === template.id;
          return (
            <Col xs={12} sm={8} md={6} key={template.id}>
              <Card
                hoverable
                size="small"
                bordered
                onClick={() => handleSelect(template.id)}
                style={{
                  border: `2px solid ${isSelected ? '#1677ff' : '#f0f0f0'}`,
                }}
                actions={[
                  isSelected ? (
                    <Tag color="blue" key="selected">✓ Đã chọn</Tag>
                  ) : (
                    <Tag key="select">Chọn</Tag>
                  ),
                ]}
              >
                {/* Preview box */}
                <div
                  style={{
                    backgroundColor: template.colors.background,
                    border: `1px solid ${template.colors.secondary}`,
                    borderRadius: 6,
                    overflow: 'hidden',
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: template.colors.primary,
                      color: '#fff',
                      padding: '8px 10px',
                      fontSize: 12,
                    }}
                  >
                    Tên của bạn
                    <br />
                    <span style={{ opacity: 0.8, fontSize: 10 }}>Chức danh</span>
                  </div>
                  <div style={{ padding: 8, fontSize: 10 }}>
                    <Text strong style={{ color: template.colors.secondary }}>
                      ● Kinh nghiệm
                    </Text>
                    <div>Vị trí tại Công ty</div>
                    <Space size={4} style={{ marginTop: 6 }}>
                      <span style={{ backgroundColor: template.colors.accent, color: '#fff', padding: '2px 6px', borderRadius: 3 }}>
                        Skill 1
                      </span>
                      <span style={{ backgroundColor: template.colors.accent, color: '#fff', padding: '2px 6px', borderRadius: 3 }}>
                        Skill 2
                      </span>
                    </Space>
                  </div>
                </div>

                <div style={{ fontWeight: 600 }}>
                  {template.icon} {template.name}
                </div>
                <div>
                  <Tag>{layoutLabels[template.layout] || '📄 1 cột'}</Tag>
                </div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {template.description}
                </Text>
                <div style={{ marginTop: 6 }}>
                  <span
                    style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', backgroundColor: template.colors.primary, marginRight: 4 }}
                    title="Màu chính"
                  />
                  <span
                    style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', backgroundColor: template.colors.secondary, marginRight: 4 }}
                    title="Màu phụ"
                  />
                  <span
                    style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', backgroundColor: template.colors.accent }}
                    title="Màu nhấn"
                  />
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Modal>
  );
};

function gridHasSidebar(grid: CustomGrid): boolean {
  return grid !== 'single';
}

export default TemplateSelector;
