// src/components/import/ImportModal.tsx
// Popup chọn nguồn import CV: hoặc từ file PDF (qua AI), hoặc từ file JSON.
import React from 'react';
import { FileText, FileJson2, Download } from 'lucide-react';
import { Modal, Button, Space, Upload, Typography } from 'antd';

const { Text } = Typography;

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportJSON: (file: File) => void;
  onImportPDF: () => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({
  isOpen,
  onClose,
  onImportJSON,
  onImportPDF,
}) => {
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      title={
        <Space>
          <Download size={20} />
          <span>Import CV</span>
        </Space>
      }
      footer={null}
      destroyOnClose
      width={480}
    >
      <Text type="secondary" style={{ display: 'block', marginBottom: 16 }}>
        Chọn nguồn để nạp dữ liệu CV vào ứng dụng:
      </Text>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Option PDF */}
        <Upload
          accept=".pdf,application/pdf"
          showUploadList={false}
          beforeUpload={() => {
            onImportPDF();
            return false;
          }}
        >
          <Button block style={{ height: 72, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 12 }}>
            <FileText size={28} color="#e8721e" />
            <span style={{ textAlign: 'left' }}>
              <strong>Import từ PDF</strong>
              <br />
              <Text type="secondary" style={{ fontSize: 12 }}>
                AI đọc toàn bộ text CV để tạo dữ liệu
              </Text>
            </span>
          </Button>
        </Upload>

        {/* Option JSON */}
        <Upload
          accept=".json,application/json"
          showUploadList={false}
          beforeUpload={(file) => {
            onImportJSON(file);
            return false;
          }}
        >
          <Button block style={{ height: 72, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 12 }}>
            <FileJson2 size={28} color="#4f6df5" />
            <span style={{ textAlign: 'left' }}>
              <strong>Import từ JSON</strong>
              <br />
              <Text type="secondary" style={{ fontSize: 12 }}>
                Nạp dữ liệu CV từ file .json đã xuất
              </Text>
            </span>
          </Button>
        </Upload>
      </div>
    </Modal>
  );
};

export default ImportModal;
