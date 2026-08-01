// src/components/PreviewModal.tsx
import React, { useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCw, Printer, Download } from 'lucide-react';
import { Modal, Button, Space, Slider, Spin } from 'antd';
import { pdf } from '@react-pdf/renderer';
import type { CVData } from '../../types';
import type { TemplateType, CVThemeColors, CustomLayoutConfig } from '../../types/template.types';
import PDFDocument from '../PDFdocument';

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
  const [zoom, setZoom] = useState(1);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  async function generatePreview() {
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    if (isOpen && data.personalInfo.fullName) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void generatePreview();
    }
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
        setPdfUrl(null);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, data, templateId, colors]);

  const handlePrint = () => {
    if (iframeRef.current) {
      try {
        (iframeRef.current?.contentWindow as Window | null)?.print();
      } catch (error) {
        console.error('Error printing:', error);
      }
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
        <Space>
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
            <Button icon={<RotateCw size={16} />} onClick={() => setZoom(1)} />
          </Space>
          <Button type="default" icon={<Printer size={16} />} onClick={handlePrint}>
            In
          </Button>
          <Button type="primary" icon={<Download size={16} />} onClick={() => { onClose(); onExportPDF(); }}>
            Xuất PDF
          </Button>
        </Space>
      }
      destroyOnClose
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 400,
          overflow: 'auto',
        }}
      >
        {loading || !pdfUrl ? (
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <p style={{ marginTop: 12 }}>Đang tạo bản xem trước...</p>
          </div>
        ) : (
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
        )}
      </div>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <span style={{ fontSize: 11, color: '#999' }}>made by phamquan-it</span>
      </div>
    </Modal>
  );
};
