// src/components/layout/Header.tsx
import React, { useState } from "react";
import {
  FileText,
  Palette,
  FolderOpen,
  Sparkles,
  Download,
  Eye,
  Command,
  ShieldCheck,
  Mail,
  Bot,
  Info,
} from "lucide-react";
import "./Header.css";
import { Button, Tooltip, Space } from "antd";
import { useAppDispatch } from "../store/hooks";
import { toggleTemplateSelector } from "../store/slices/uiSlice";
import { ATSCheckDrawer } from "../components/ats/ATSCheckDrawer";
import { CommandPopup } from "../components/CommandPopup";
import { AboutModal } from "../components/AboutModal";

interface HeaderProps {
  onManualGenerate: () => void;
  onExportPDF: () => void;
  onPreview: () => void;
  onSendEmail: () => void;
  onProjectSuggestion: () => void;
  onOpenAI: () => void;
  isGenerating: boolean;
  selectedJob: string;
}

export const Header: React.FC<HeaderProps> = ({
  onManualGenerate,
  onExportPDF,
  onPreview,
  onSendEmail,
  onProjectSuggestion,
  onOpenAI,
  isGenerating,
  selectedJob,
}) => {
  const dispatch = useAppDispatch();
  const [showATSCheck, setShowATSCheck] = useState(false);
  const [showCommandPopup, setShowCommandPopup] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  // Shortcut Ctrl+K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setShowCommandPopup(true);
      }
      if (e.key === "Escape" && showCommandPopup) {
        setShowCommandPopup(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showCommandPopup]);

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          {/* Logo */}
          <h1>
            <FileText className="header-icon" />
            CV Creator Pro
          </h1>

          {/* Actions */}
          <Space className="header-actions" wrap>
            <Tooltip title="Chọn mẫu thiết kế">
              <Button
                className="header-btn"
                icon={<Palette size={20} />}
                onClick={() => dispatch(toggleTemplateSelector())}
              >
                Mẫu
              </Button>
            </Tooltip>

            <Tooltip title="Dự án đề xuất">
              <Button
                className="header-btn"
                icon={<FolderOpen size={20} />}
                onClick={onProjectSuggestion}
              >
                Gợi ý
              </Button>
            </Tooltip>

            <Button
              type="primary"
              className="header-btn"
              icon={isGenerating ? undefined : <Sparkles size={20} />}
              loading={isGenerating}
              disabled={!selectedJob}
              onClick={onManualGenerate}
            >
              {isGenerating ? "Đang tạo..." : "Tạo lại"}
            </Button>

            <Tooltip title="Xuất PDF">
              <Button
                className="header-btn"
                icon={<Download size={20} />}
                onClick={onExportPDF}
              >
                PDF
              </Button>
            </Tooltip>

            <Tooltip title="Xem trước CV">
              <Button
                className="header-btn"
                icon={<Eye size={20} />}
                onClick={onPreview}
              >
                Xem trước
              </Button>
            </Tooltip>

            <Tooltip title="Quick Command (Ctrl+K)">
              <Button
                className="header-btn"
                icon={<Command size={18} />}
                onClick={() => setShowCommandPopup(true)}
              >
                Ctrl+K
              </Button>
            </Tooltip>

            <Tooltip title="Kiểm tra ATS Compatibility">
              <Button
                danger
                className="header-btn"
                icon={<ShieldCheck size={20} />}
                onClick={() => setShowATSCheck(true)}
              >
                ATS
              </Button>
            </Tooltip>

            <Tooltip title="Gửi CV qua email">
              <Button
                className="header-btn"
                icon={<Mail size={20} />}
                onClick={onSendEmail}
              >
                Gửi email
              </Button>
            </Tooltip>

            <Tooltip title="Hỏi AI hoàn thiện CV">
              <Button
                className="header-btn header-btn-ai"
                icon={<Bot size={20} />}
                onClick={onOpenAI}
              >
                Hỏi AI
              </Button>
            </Tooltip>

            <Tooltip title="Về dự án và tác giả">
              <Button
                className="header-btn"
                icon={<Info size={18} />}
                onClick={() => setShowAbout(true)}
              >
                Về tôi
              </Button>
            </Tooltip>
          </Space>
        </div>
      </header>

      {/* Modals */}
      {showATSCheck && (
        <ATSCheckDrawer
          isOpen={showATSCheck}
          onClose={() => setShowATSCheck(false)}
        />
      )}

      {showCommandPopup && (
        <CommandPopup
          isOpen={showCommandPopup}
          onClose={() => setShowCommandPopup(false)}
          onPreview={onPreview}
          onExport={onExportPDF}
          onEmail={onSendEmail}
          onOpenAI={onOpenAI}
        />
      )}

      {showAbout && (
        <AboutModal
          isOpen={showAbout}
          onClose={() => setShowAbout(false)}
        />
      )}
    </>
  );
};

export default Header;
