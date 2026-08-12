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
  SlidersHorizontal,
  Menu as MenuIcon,
} from "lucide-react";
import "./Header.css";
import { Button, Tooltip, Space, Drawer } from "antd";
import { useAppDispatch } from "../store/hooks";
import { toggleTemplateSelector } from "../store/slices/uiSlice";
import { ATSCheckDrawer } from "../components/ats/ATSCheckDrawer";
import { CommandPopup } from "../components/CommandPopup";
import { AboutModal } from "../components/AboutModal";
import { AIRulesModal } from "../components/rules/AIRulesModal";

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
  const [showAIRules, setShowAIRules] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleMobileAction = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          {/* Logo */}
          <h1 className="header-logo">
            <FileText className="header-icon" />
            <span>CV Creator</span>
          </h1>

          {/* Desktop & Tablet Actions */}
          <div className="header-actions-desktop">
            <Space size={6} wrap={false}>
              <Tooltip title="Chọn mẫu thiết kế">
                <Button
                  className="header-btn"
                  icon={<Palette size={18} />}
                  onClick={() => dispatch(toggleTemplateSelector())}
                >
                  <span className="btn-text">Mẫu</span>
                </Button>
              </Tooltip>

              <Tooltip title="Dự án đề xuất">
                <Button
                  className="header-btn header-btn-secondary"
                  icon={<FolderOpen size={18} />}
                  onClick={onProjectSuggestion}
                >
                  <span className="btn-text">Gợi ý</span>
                </Button>
              </Tooltip>

              <Button
                type="primary"
                className="header-btn"
                icon={isGenerating ? undefined : <Sparkles size={18} />}
                loading={isGenerating}
                disabled={!selectedJob}
                onClick={onManualGenerate}
              >
                <span className="btn-text">{isGenerating ? "Đang tạo..." : "Tạo lại"}</span>
              </Button>

              <Tooltip title="Xuất PDF">
                <Button
                  className="header-btn"
                  icon={<Download size={18} />}
                  onClick={onExportPDF}
                >
                  <span className="btn-text">PDF</span>
                </Button>
              </Tooltip>

              <Tooltip title="Xem trước CV">
                <Button
                  className="header-btn"
                  icon={<Eye size={18} />}
                  onClick={onPreview}
                >
                  <span className="btn-text">Xem trước</span>
                </Button>
              </Tooltip>

              <Tooltip title="Quick Command (Ctrl+K)">
                <Button
                  className="header-btn header-btn-secondary"
                  icon={<Command size={16} />}
                  onClick={() => setShowCommandPopup(true)}
                >
                  <span className="btn-text">Ctrl+K</span>
                </Button>
              </Tooltip>

              <Tooltip title="Kiểm tra ATS Compatibility">
                <Button
                  danger
                  className="header-btn"
                  icon={<ShieldCheck size={18} />}
                  onClick={() => setShowATSCheck(true)}
                >
                  <span className="btn-text">ATS</span>
                </Button>
              </Tooltip>

              <Tooltip title="Gửi CV qua email">
                <Button
                  className="header-btn header-btn-secondary"
                  icon={<Mail size={18} />}
                  onClick={onSendEmail}
                >
                  <span className="btn-text">Email</span>
                </Button>
              </Tooltip>

              <Tooltip title="Hỏi AI hoàn thiện CV">
                <Button
                  className="header-btn header-btn-ai"
                  icon={<Bot size={18} />}
                  onClick={onOpenAI}
                >
                  <span className="btn-text">Hỏi AI</span>
                </Button>
              </Tooltip>

              <Tooltip title="Quản lý AI rules (quy tắc AI phải tuân theo)">
                <Button
                  className="header-btn header-btn-secondary"
                  icon={<SlidersHorizontal size={16} />}
                  onClick={() => setShowAIRules(true)}
                >
                  <span className="btn-text">Rules</span>
                </Button>
              </Tooltip>

              <Tooltip title="Về dự án và tác giả">
                <Button
                  className="header-btn header-btn-secondary"
                  icon={<Info size={16} />}
                  onClick={() => setShowAbout(true)}
                >
                  <span className="btn-text">Về tôi</span>
                </Button>
              </Tooltip>
            </Space>
          </div>

          {/* Mobile Quick Action Buttons & Menu Trigger */}
          <div className="header-actions-mobile">
            <Button
              className="header-btn mobile-icon-btn"
              icon={<Palette size={18} />}
              onClick={() => dispatch(toggleTemplateSelector())}
            />

            <Button
              type="primary"
              className="header-btn mobile-icon-btn"
              icon={isGenerating ? undefined : <Sparkles size={18} />}
              loading={isGenerating}
              disabled={!selectedJob}
              onClick={onManualGenerate}
            />

            <Button
              className="header-btn mobile-icon-btn"
              icon={<Eye size={18} />}
              onClick={onPreview}
            />

            <Button
              className="header-btn header-btn-ai mobile-icon-btn"
              icon={<Bot size={18} />}
              onClick={onOpenAI}
            />

            <Button
              className="header-btn mobile-menu-btn"
              icon={<MenuIcon size={20} />}
              onClick={() => setMobileMenuOpen(true)}
            />
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <Drawer
        title="Danh mục công cụ"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        className="mobile-header-drawer"
        width={280}
      >
        <div className="mobile-drawer-content">
          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Palette size={18} />}
            onClick={() => handleMobileAction(() => dispatch(toggleTemplateSelector()))}
          >
            Chọn mẫu thiết kế
          </Button>

          <Button
            block
            size="large"
            type="primary"
            className="mobile-drawer-btn"
            icon={<Sparkles size={18} />}
            loading={isGenerating}
            disabled={!selectedJob}
            onClick={() => handleMobileAction(onManualGenerate)}
          >
            {isGenerating ? "Đang tạo..." : "Tạo lại CV"}
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Eye size={18} />}
            onClick={() => handleMobileAction(onPreview)}
          >
            Xem trước CV
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Download size={18} />}
            onClick={() => handleMobileAction(onExportPDF)}
          >
            Xuất file PDF
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn mobile-btn-ai"
            icon={<Bot size={18} />}
            onClick={() => handleMobileAction(onOpenAI)}
          >
            Trợ lý AI
          </Button>

          <Button
            block
            size="large"
            danger
            className="mobile-drawer-btn"
            icon={<ShieldCheck size={18} />}
            onClick={() => handleMobileAction(() => setShowATSCheck(true))}
          >
            Kiểm tra ATS
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<FolderOpen size={18} />}
            onClick={() => handleMobileAction(onProjectSuggestion)}
          >
            Gợi ý dự án
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Mail size={18} />}
            onClick={() => handleMobileAction(onSendEmail)}
          >
            Gửi CV qua Email
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Command size={18} />}
            onClick={() => handleMobileAction(() => setShowCommandPopup(true))}
          >
            Lệnh nhanh (Ctrl+K)
          </Button>

          <Button
            block
            size="large"
            className="mobile-drawer-btn"
            icon={<Info size={18} />}
            onClick={() => handleMobileAction(() => setShowAbout(true))}
          >
            Về ứng dụng
          </Button>
        </div>
      </Drawer>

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

      {showAIRules && (
        <AIRulesModal
          isOpen={showAIRules}
          onClose={() => setShowAIRules(false)}
        />
      )}
    </>
  );
};

export default Header;
