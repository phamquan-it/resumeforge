// src/components/preview/PreviewModal.tsx
import React, { useRef, useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, Printer, Download, ExternalLink } from 'lucide-react';
import { Modal, Button, Space, Slider, Spin, Alert } from 'antd';
import { pdf } from '@react-pdf/renderer';
import type { CVData } from '../../types';
import type { TemplateType, CVThemeColors, CustomLayoutConfig } from '../../types/template.types';
import PDFDocument from '../PDFdocument';
import PDFCanvasViewer from './PDFCanvasViewer';

// Ngưỡng xem như "mobile" (khớp breakpoint của Header) — nơi iframe PDF mặc định
// của trình duyệt/OS thường không được hỗ trợ (khung trắng).
const MOBILE_BREAKPOINT = '(max-width: 768px)';

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: CVData;
  templateId: TemplateType;
  colors?: CVThemeColors | null;
  customLayout?: CustomLayoutConfig | null;
  onExportPDF: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  onClose,
  data,
  templateId,
  colors,
  customLayout,
  onExportPDF,
}) => {
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Phát hiện mobile (reactive khi xoay màn hình / resize). Desktop → iframe, mobile → canvas.
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_BREAKPOINT).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_BREAKPOINT);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  async function generatePreview() {
    setLoading(true);
    setGenError(null);
    try {
      const blob = await pdf(
        <PDFDocument data={data} templateId={templateId} colors={colors} customLayout={customLayout} />
      ).toBlob();

      if (!blob || blob.size === 0) {
        throw new Error('PDF blob is empty');
      }

      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }

      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    } catch (error) {
      console.error('Error generating preview:', error);
      setGenError('Không tạo được bản xem trước. Vui lòng xuất PDF trực tiếp để kiểm tra.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isOpen && data.personalInfo.fullName) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void generatePreview();
    }
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, data, templateId, colors]);

  // In: desktop dùng iframe (bộ in của PDF nhúng); mobile mở PDF tab mới.
  const handlePrint = () => {
    if (isMobile) {
      if (pdfUrl) window.open(pdfUrl, '_blank');
      return;
    }
    if (!iframeRef.current) return;
    try {
      (iframeRef.current?.contentWindow as Window | null)?.print();
    } catch (error) {
      console.error('Error printing:', error);
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={900}
      style={{ top: 20 }}
      title={`Xem trước CV${data.personalInfo.fullName ? ` - ${data.personalInfo.fullName}` : ''}`}
      footer={
        <Space wrap>
          <span>Template: <strong>{customLayout ? customLayout.name : templateId.toUpperCase()}</strong></span>
          <Space size="small">
            <Button icon={<ZoomOut size={16} />} onClick={() => setZoom(Math.max(zoom - 0.1, 0.5))} />
            <Slider
              min={50}
              max={200}
              value={Math.round(zoom * 100)}
              onChange={(v) => setZoom(v / 100)}
              style={{ width: 120 }}
              tooltip={{ formatter: (v) => `${v}%` }}
            />
            <Button icon={<ZoomIn size={16} />} onClick={() => setZoom(Math.min(zoom + 0.1, 2))} />
          </Space>
          <Button icon={<Printer size={16} />} onClick={handlePrint}>
            In
          </Button>
          <Button type="primary" icon={<Download size={16} />} onClick={() => { onClose(); onExportPDF(); }}>
            Xuất PDF
          </Button>
        </Space>
      }
      destroyOnClose
    >
      <div style={{ position: 'relative' }}>
        {loading && (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <p style={{ marginTop: 12 }}>Đang tạo bản xem trước...</p>
          </div>
        )}

        {!loading && genError && (
          <Alert
            type="warning"
            showIcon
            message="Không tạo được preview"
            description={genError}
            action={<Button size="small" icon={<ExternalLink size={14} />} onClick={onExportPDF}>Xuất PDF</Button>}
          />
        )}

        {!loading && !genError && pdfUrl && (
          isMobile ? (
            // Mobile: canvas (không phụ thuộc viewer PDF mặc định — hoạt động ổn định).
            <PDFCanvasViewer url={pdfUrl} zoom={zoom} />
          ) : (
            // Desktop: iframe — bộ đọc PDF nhúng của trình duyệt (mượt, chọn được chữ, in được).
            <iframe
              ref={iframeRef}
              src={pdfUrl}
              title="CV Preview"
              style={{
                width: '100%',
                height: '70vh',
                border: '1px solid #d9d9d9',
                borderRadius: 8,
                transform: `scale(${zoom})`,
                transformOrigin: 'top center',
              }}
            />
          )
        )}

        {!loading && !genError && !pdfUrl && (
          <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Chưa có dữ liệu để xem trước.</div>
        )}
      </div>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <span style={{ fontSize: 11, color: '#999' }}>made by phamquan-it</span>
      </div>
    </Modal>
  );
};

export default PreviewModal;
