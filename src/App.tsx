// src/App.tsx
import { useEffect, useState } from "react";
import { message, Button, Input, DatePicker, Tag, Space, Modal, Checkbox } from "antd";
import dayjs from "dayjs";
import { LanguageSelector } from "./components/languages/LanguageSelector";
import type { LanguageTemplate } from "./utils/languageTemplates";

import { pdf } from "@react-pdf/renderer";
import {
  Plus,
  Trash2,
  Brain,
  Briefcase,
  User,
  Target,
  GraduationCap,
  Wrench,
  FolderKanban,
  Award,
  Trophy,
  Languages,
  HeartHandshake,
  Upload as UploadIcon,
  Download as DownloadIcon,
} from "lucide-react";
import "./App.css";
import type { TemplateType, CVThemeColors, CustomLayoutConfig } from "./types/template.types";
import { customLayoutStorage } from "./utils/customLayoutStorage";
import jobProfiles from "./data/jobProfiles";
import AppFooter from "./layouts/footer";
import {
  ExperienceSelector,
  type ExperienceTemplate,
} from "./components/ExperienceSelector";
import { PDFDocument } from "./components/PDFdocument";
import type { ProjectTemplate } from "./utils/projectStorage";
import { ProjectSelector } from "./components/projects/ProjectSelector";
import ListProjects from "./components/projects/ListProjects";
import ListEducation from "./components/education/ListEducation";
import { EducationSelector } from "./components/education/EducationSelector";
import type { EducationTemplate } from "./utils/educationStorage";
import {
  CertificationSelector,
  type CertificationTemplate,
} from "./components/certifications/CertificationSelector";
import { ListCertifications } from "./components/certifications/ListCertifications";
import {
  AwardSelector,
  type AwardTemplate,
} from "./components/awards/AwardSelector";
import { ListAwards } from "./components/awards/ListAwards";
import { ListLanguages } from "./components/languages/ListLanguages";
import { ListHobbies } from "./components/hobbies/ListHobbies";
import { PersonalInfoSelector } from "./components/personal/PersonalInfoSelector";
import type { PersonalInfoTemplate } from "./utils/personalInfoStorage";

// Import Redux hooks và actions
import { useAppDispatch, useAppSelector } from "./store/hooks";
import {
  // CV actions
  updatePersonalInfo,
  addEducation,
  updateEducation,
  removeEducation,
  addExperience,
  updateExperience,
  removeExperience,
  updateSkill,
  removeSkill,
  addSkill,
  addSkillWithData,
  addProject,
  updateProject,
  removeProject,
  addCertification,
  updateCertification,
  removeCertification,
  addAward,
  updateAward,
  removeAward,
  addLanguage,
  updateLanguage,
  removeLanguage,
  addHobby,
  updateHobby,
  removeHobby,
  setSelectedJob,
  setGenerating,
  setShowPreview,
  setObjective,
  setSummary,
  setTitle,
  setSkills,
  setPersonalInfo,
  setCVData,
  addMultipleEducation,
  addProjectWithData,
} from "./store/slices/cvSlice";

import {
  toggleExperienceSelector,
  toggleEducationSelector,
  toggleProjectSelector,
  toggleCertificationSelector,
  toggleAwardSelector,
  toggleTemplateSelector,
  setSelectedTemplate,
  setCVColor,
  resetCVColor,
  togglePersonalInfoSelector,
  setActiveSection,
  type CVSection,
} from "./store/slices/uiSlice";
import { generateContent } from "./utils/generateContent";
import { TemplateSelector } from "./components/templates/TemplateSelector";
import { PreviewModal } from "./components/preview/PreviewModal";
import type { HobbyTemplate } from "./utils/hobbyStorage";
import { HobbySelector } from "./components/hobbies/HobbySelector";
import { EmailModal } from "./components/EmailModal";
import { AIPromptModal } from "./components/ai/AIPromptModal";
import { ImportModal } from "./components/import/ImportModal";
import EducationEffectManager from "./components/effects/EducationEffectManager";
import { useEducationEffect } from "./components/effects/EducationEffectManager";
import { EducationEffectListener } from "./utils/listeners/educationEffectListener";
import { useProjectEffect } from "./hooks/useProjectEffect";
import { ProjectSuggestionPanel } from "./components/projects/ProjectSuggestionPanel";
import SkillItem from "./components/skills/SkillItem";
import SkillSelector, {
  type SkillSuggestion,
} from "./components/skills/SkillSelector";
import JobGrid from "./components/jobs/JobGrid";
import JobBoard from "./components/jobs/JobBoard";
import { loadSampleJobs, importJobs } from "./store/slices/jobSlice";
import jobStorage from "./utils/jobStorage";
import { lenientImportCV } from "./utils/importCV";
import { avatarStorage } from "./utils/avatarStorage";
import { personalInfoDBS } from "./utils/personalInfoDBS";
import Header from "./layouts/Header";
import AvatarUpload from "./components/personal/AvatarUpload";

// ==================== MAIN APP ====================
function App() {
  const dispatch = useAppDispatch();
  const { analyze, autoAddProjects } = useProjectEffect();
  // Lấy state từ Redux
  const cvData = useAppSelector((state) => state.cv.data);
  const selectedJob = useAppSelector((state) => state.cv.selectedJob);
  const isGenerating = useAppSelector((state) => state.cv.isGenerating);
  const showPreview = useAppSelector((state) => state.cv.showPreview);
  const selectedTemplate = useAppSelector((state) => state.ui.selectedTemplate);
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const jobs = useAppSelector((state) => state.jobs.jobs);
  const selectedJobId = useAppSelector((state) => state.jobs.selectedJobId);
  const cvPrimaryColor = useAppSelector((state) => state.ui.cvPrimaryColor);
  const cvAccentColor = useAppSelector((state) => state.ui.cvAccentColor);

  // Màu cấu hình CV (null = dùng màu gốc template)
  const cvTheme: CVThemeColors | null =
    cvPrimaryColor && cvAccentColor ? { primary: cvPrimaryColor, accent: cvAccentColor } : null;

  // Job đang active (dùng cho AI soạn email).
  const activeJob = jobs.find((j) => j.id === selectedJobId) || null;

  const [showJobBoard, setShowJobBoard] = useState(false);
  const [showSkillSelector, setShowSkillSelector] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  // Cờ: đã load jobs từ IndexedDB xong (tránh ghi đè dữ liệu mẫu lên dữ liệu đã lưu).
  const [jobsHydrated, setJobsHydrated] = useState(false);
  // Bật/tắt tự lưu "trạng thái cuối cùng" của mục Thông tin cá nhân vào IndexedDB.
  const [savePersonalInfo, setSavePersonalInfo] = useState(true);
  // Danh sách mẫu custom layout + mẫu đang active cho bản xem trước/xuất.
  const [customLayouts, setCustomLayouts] = useState<CustomLayoutConfig[]>([]);
  const [activeCustomLayout, setActiveCustomLayout] = useState<CustomLayoutConfig | null>(null);
  const showExperienceSelector = useAppSelector(
    (state) => state.ui.showExperienceSelector
  );
  const showEducationSelector = useAppSelector(
    (state) => state.ui.showEducationSelector
  );
  const showProjectSelector = useAppSelector(
    (state) => state.ui.showProjectSelector
  );
  const showCertificationSelector = useAppSelector(
    (state) => state.ui.showCertificationSelector
  );
  const showAwardSelector = useAppSelector(
    (state) => state.ui.showAwardSelector
  );
  const showTemplateSelector = useAppSelector(
    (state) => state.ui.showTemplateSelector
  );
  const showPersonalInfoSelector = useAppSelector(
    (state) => state.ui.showPersonalInfoSelector
  );

  const [showHobbySelector, setShowHobbySelector] = useState(false);
  const [isHobbySelectorOpen, setIsHobbySelectorOpen] = useState(false);

  // Thêm state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [pdfBlobForEmail, setPdfBlobForEmail] = useState<Blob | undefined>(
    undefined
  );

  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [isLanguageSelectorOpen, setIsLanguageSelectorOpen] = useState(false);

  const [showCommandPopup, setShowCommandPopup] = useState(false);
  useEffect(() => {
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
  useEffect(() => {
    // Khởi động: đọc jobs từ IndexedDB; nếu chưa có dữ liệu thì load mẫu lần đầu.
    let cancelled = false;
    (async () => {
      try {
        const stored = await jobStorage.getAll();
        if (!cancelled) {
          if (stored.length > 0) {
            dispatch(importJobs(stored));
          } else {
            dispatch(loadSampleJobs());
          }
          setJobsHydrated(true);
        }
      } catch (error) {
        console.error('Error loading jobs from IndexedDB:', error);
        if (!cancelled) {
          dispatch(loadSampleJobs());
          setJobsHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  // Persist mỗi khi jobs đổi (sau khi đã hydrate từ DB).
  useEffect(() => {
    if (jobsHydrated) {
      void jobStorage.saveAll(jobs);
    }
  }, [jobs, jobsHydrated]);

  // Khôi phục ảnh đại diện cuối cùng từ IndexedDB khi app khởi động.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const savedAvatar = await avatarStorage.load();
        if (!cancelled && savedAvatar) {
          dispatch(updatePersonalInfo({ field: "avatar", value: savedAvatar }));
        }
      } catch (error) {
        console.error("Error loading avatar from IndexedDB:", error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  // Khôi phục "trạng thái cuối cùng" của Thông tin cá nhân khi app khởi động.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const saved = await personalInfoDBS.load();
        if (!cancelled && saved) {
          dispatch(
            setPersonalInfo({
              ...cvData.personalInfo,
              fullName: saved.fullName ?? cvData.personalInfo.fullName,
              title: saved.title ?? cvData.personalInfo.title,
              email: saved.email ?? cvData.personalInfo.email,
              phone: saved.phone ?? cvData.personalInfo.phone,
              address: saved.address ?? cvData.personalInfo.address,
              website: saved.website ?? cvData.personalInfo.website ?? "",
              linkedin: saved.linkedin ?? cvData.personalInfo.linkedin ?? "",
              github: saved.github ?? cvData.personalInfo.github ?? "",
              birthdate: saved.birthdate ?? cvData.personalInfo.birthdate ?? "",
              gender: saved.gender ?? cvData.personalInfo.gender ?? "",
            })
          );
        }
      } catch (error) {
        console.error("Error loading personal info from IndexedDB:", error);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  // Tự lưu personalInfo mỗi khi đổi (nếu checkbox "Lưu trạng thái cuối cùng" bật).
  useEffect(() => {
    if (savePersonalInfo) {
      void personalInfoDBS.save(cvData.personalInfo);
    }
  }, [cvData.personalInfo, savePersonalInfo]);

  // Nạp mẫu custom layout đã lưu khi app khởi động.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const saved = await customLayoutStorage.getAll();
        if (!cancelled) setCustomLayouts(saved);
      } catch (error) {
        console.error("Error loading custom layouts:", error);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist danh sách custom layout mỗi khi đổi.
  useEffect(() => {
    void customLayoutStorage.saveAll(customLayouts);
  }, [customLayouts]);

  const { hasEducation } = useEducationEffect(selectedJob);

  // Thêm hàm xử lý
  const handleSelectLanguageTemplate = (template: LanguageTemplate) => {
    dispatch(addLanguage());
    // Cập nhật language vừa thêm
    const langList = cvData.languages;
    if (langList.length > 0) {
      const lastId = langList[langList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateLanguage({ id: lastId, field: "name", value: template.name })
        );
        dispatch(
          updateLanguage({ id: lastId, field: "level", value: template.level })
        );
        if (template.certificate) {
          dispatch(
            updateLanguage({
              id: lastId,
              field: "certificate",
              value: template.certificate,
            })
          );
        }
        if (template.score) {
          dispatch(
            updateLanguage({
              id: lastId,
              field: "score",
              value: template.score,
            })
          );
        }
      }
    }
    setShowLanguageSelector(false);
    setIsLanguageSelectorOpen(false);
  };
  // Thêm hàm xử lý gửi email
  const handleSendEmail = async () => {
    if (!cvData.personalInfo.fullName) {
      message.warning("Vui lòng nhập ít nhất họ tên trước khi gửi email!");
      return;
    }

    try {
      // Tạo PDF blob để đính kèm
      const blob = await pdf(
        <PDFDocument
          data={cvData}
          templateId={selectedTemplate as TemplateType}
          colors={cvTheme}
          customLayout={activeCustomLayout}
        />
      ).toBlob();
      setPdfBlobForEmail(blob);
      setShowEmailModal(true);
    } catch (error) {
      console.error("Error preparing PDF for email:", error);
      message.error("Có lỗi xảy ra khi chuẩn bị CV. Vui lòng thử lại!");
    }
  };

  const handleSelectHobbyTemplate = (template: HobbyTemplate) => {
    dispatch(addHobby());
    // Cập nhật hobby vừa thêm
    const hobbyList = cvData.hobbies;
    if (hobbyList.length > 0) {
      const lastId = hobbyList[hobbyList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateHobby({ id: lastId, field: "name", value: template.name })
        );
        dispatch(
          updateHobby({
            id: lastId,
            field: "icon",
            value: template.icon || "❤️",
          })
        );
        if (template.description) {
          dispatch(
            updateHobby({
              id: lastId,
              field: "description",
              value: template.description,
            })
          );
        }
      }
    }
    setShowHobbySelector(false);
    setIsHobbySelectorOpen(false);
  };

  // Thêm state
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Thêm hàm mở preview
  const handlePreview = () => {
    if (!cvData.personalInfo.fullName) {
      message.warning("Vui lòng nhập ít nhất họ tên trước khi xem trước!");
      return;
    }
    setShowPreviewModal(true);
  };

  // ===== Handle Select Personal Info Template =====
  const handleSelectPersonalInfoTemplate = (template: PersonalInfoTemplate) => {
    dispatch(
      setPersonalInfo({
        fullName: template.fullName,
        title: template.title,
        email: template.email,
        phone: template.phone,
        address: template.address,
        website: template.website || "",
        linkedin: template.linkedin || "",
        github: template.github || "",
        birthdate: template.birthdate || "",
        gender: template.gender || "",
      })
    );
    dispatch(togglePersonalInfoSelector());
  };

  // ===== Handle Select Education Template =====
  const handleSelectEducationTemplate = (template: EducationTemplate) => {
    dispatch(addEducation());
    // Update the newly added education
    const educationList = cvData.education;
    if (educationList.length > 0) {
      const lastId = educationList[educationList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateEducation({
            id: lastId,
            field: "institution",
            value: template.institution,
          })
        );
        dispatch(
          updateEducation({
            id: lastId,
            field: "degree",
            value: template.degree,
          })
        );
        dispatch(
          updateEducation({
            id: lastId,
            field: "field",
            value: template.field,
          })
        );
        dispatch(
          updateEducation({
            id: lastId,
            field: "startDate",
            value: template.startDate,
          })
        );
        dispatch(
          updateEducation({
            id: lastId,
            field: "endDate",
            value: template.endDate,
          })
        );
        if (template.description) {
          dispatch(
            updateEducation({
              id: lastId,
              field: "description",
              value: template.description,
            })
          );
        }
      }
    }
  };

  // ===== Handle Select Experience Template =====
  const handleSelectExperienceTemplate = (template: ExperienceTemplate) => {
    dispatch(addExperience());
    const experienceList = cvData.experience;
    if (experienceList.length > 0) {
      const lastId = experienceList[experienceList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateExperience({
            id: lastId,
            field: "company",
            value: template.company,
          })
        );
        dispatch(
          updateExperience({
            id: lastId,
            field: "position",
            value: template.position,
          })
        );
        dispatch(
          updateExperience({
            id: lastId,
            field: "description",
            value: template.description,
          })
        );
      }
    }
  };

  // ===== Handle Select Project Template =====
  const handleSelectProjectTemplate = (template: ProjectTemplate) => {
    dispatch(addProject());
    const projectList = cvData.projects;
    if (projectList.length > 0) {
      const lastId = projectList[projectList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateProject({ id: lastId, field: "name", value: template.name })
        );
        dispatch(
          updateProject({
            id: lastId,
            field: "description",
            value: template.description,
          })
        );
        dispatch(
          updateProject({
            id: lastId,
            field: "technologies",
            value: template.technologies,
          })
        );
        if (template.link) {
          dispatch(
            updateProject({ id: lastId, field: "link", value: template.link })
          );
        }
      }
    }
  };

  // ===== Handle Select Certification Template =====
  const handleSelectCertificationTemplate = (
    template: CertificationTemplate
  ) => {
    dispatch(addCertification());
    const certList = cvData.certifications;
    if (certList.length > 0) {
      const lastId = certList[certList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateCertification({
            id: lastId,
            field: "name",
            value: template.name,
          })
        );
        dispatch(
          updateCertification({
            id: lastId,
            field: "issuer",
            value: template.issuer,
          })
        );
      }
    }
  };

  // ===== Handle Select Award Template =====
  const handleSelectAwardTemplate = (template: AwardTemplate) => {
    dispatch(addAward());
    const awardList = cvData.awards;
    if (awardList.length > 0) {
      const lastId = awardList[awardList.length - 1]?.id;
      if (lastId) {
        dispatch(
          updateAward({
            id: lastId,
            field: "name",
            value: template.name,
          })
        );
        dispatch(
          updateAward({
            id: lastId,
            field: "organizer",
            value: template.organizer,
          })
        );
      }
    }
  };

  // ===== Handle Select Skill Template =====
  const handleSelectSkill = (suggestion: SkillSuggestion) => {
    dispatch(addSkillWithData({ name: suggestion.name, category: suggestion.category, level: 3 }));
  };

  // ===== Auto Generate CV Content =====
  const handleAutoGenerate = () => {
    if (!selectedJob) {
      dispatch(setGenerating(false));
      return;
    }

    dispatch(setGenerating(true));

    try {
      const job = jobProfiles.find((j) => j.id === selectedJob);
      const content = generateContent(selectedJob);

      dispatch(setObjective(content.objective));
      dispatch(setSummary(content.summary));
      dispatch(
        setSkills(
          content.skills.map((name, index) => ({
            id: `skill-${Date.now()}-${index}`,
            name: name,
            level: Math.floor(Math.random() * 3) + 3,
          }))
        )
      );
      dispatch(setTitle(job?.title || ""));

      // Phân tích và thêm project tự động
      setTimeout(() => {
        analyze();
        autoAddProjects();
      }, 100);

      // Thêm education tự động nếu chưa có
      if (!hasEducation) {
        const educationListener = EducationEffectListener.getInstance();
        const newEducations = educationListener.getEducation(
          cvData.education,
          selectedJob
        );
        if (newEducations.length > 0) {
          dispatch(addMultipleEducation(newEducations));
        }
      }

      dispatch(setShowPreview(true));
      dispatch(setGenerating(false));
    } catch (error) {
      console.error("Error generating content:", error);
      dispatch(setGenerating(false));
      message.error("Có lỗi xảy ra khi tạo nội dung. Vui lòng thử lại!");
    }
  };
  // ===== Auto generate when job is selected =====
  useEffect(() => {
    if (selectedJob) {
      handleAutoGenerate();
    }
    return () => {
      dispatch(setGenerating(false));
    };
  }, [selectedJob]);

  // ===== Manual Generate =====
  const handleManualGenerate = () => {
    if (!selectedJob) {
      message.warning("Vui lòng chọn vị trí công việc!");
      return;
    }
    handleAutoGenerate();
  };

  // ===== Export PDF =====
  const handleExportPDF = async () => {
    if (!cvData.personalInfo.fullName) {
      message.warning("Vui lòng nhập ít nhất họ tên trước khi xuất PDF!");
      return;
    }

    try {
      const blob = await pdf(
        <PDFDocument
          data={cvData}
          templateId={selectedTemplate as TemplateType}
          colors={cvTheme}
          customLayout={activeCustomLayout}
        />
      ).toBlob();

      if (!blob || blob.size === 0) {
        throw new Error("PDF blob is empty");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `CV_${cvData.personalInfo.fullName || "MyCV"}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (error) {
      console.error("Error generating PDF:", error);
      message.error(
        `Có lỗi xảy ra khi tạo PDF: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  };

  // ===== Import CV từ file JSON (lenient: nhận dữ liệu khớp, cảnh báo chỗ thiếu/sai, bỏ qua phần không khớp) =====
  const handleImportCV = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        const { data, warnings } = lenientImportCV(parsed, cvData);
        dispatch(setCVData(data));

        Modal.info({
          title: "Import CV hoàn tất",
          content: (
            <div>
              <p>Đã nạp dữ liệu CV từ file. Các trường sai/thiếu được bỏ qua.</p>
              {warnings.length > 0 ? (
                <ul style={{ maxHeight: 240, overflowY: 'auto', paddingLeft: 18 }}>
                  {warnings.map((w, i) => (
                    <li key={i} style={{ fontSize: 12 }}>{w}</li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: '#52c41a' }}>✓ Không có cảnh báo nào.</p>
              )}
            </div>
          ),
          onOk: () => {},
        });
      } catch (err) {
        console.error("Import CV error:", err);
        message.error("File JSON không hợp lệ. Vui lòng kiểm tra lại!");
      }
    };
    reader.readAsText(file);
    return false;
  };

  // ===== Export CV ra file JSON (đối xứng với Import CV) =====
  const handleExportCV = () => {
    try {
      const dataStr = JSON.stringify({ exportedAt: new Date().toISOString(), cv: cvData }, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `CV_${cvData.personalInfo.fullName || 'MyCV'}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      message.success('Đã xuất CV ra file JSON!');
    } catch (error) {
      console.error('Export CV error:', error);
      message.error('Không thể xuất file CV. Vui lòng thử lại!');
    }
  };

  const currentJob = jobProfiles.find((j) => j.id === selectedJob);
  const [showProjectSuggestionPopup, setShowProjectSuggestionPopup] =
    useState(false);

  const navItems: { key: CVSection; label: string; icon: React.ReactNode }[] = [
    { key: "job", label: "Công việc & AI", icon: <Briefcase size={18} /> },
    { key: "personal", label: "Thông tin cá nhân", icon: <User size={18} /> },
    { key: "objective", label: "Mục tiêu & Tóm tắt", icon: <Target size={18} /> },
    { key: "education", label: "Học vấn", icon: <GraduationCap size={18} /> },
    { key: "experience", label: "Kinh nghiệm", icon: <Briefcase size={18} /> },
    { key: "skills", label: "Kỹ năng", icon: <Wrench size={18} /> },
    { key: "projects", label: "Dự án", icon: <FolderKanban size={18} /> },
    { key: "certifications", label: "Chứng chỉ", icon: <Award size={18} /> },
    { key: "awards", label: "Danh hiệu & Giải thưởng", icon: <Trophy size={18} /> },
    { key: "languages", label: "Ngôn ngữ", icon: <Languages size={18} /> },
    { key: "hobbies", label: "Sở thích", icon: <HeartHandshake size={18} /> },
  ];

  return (
    <EducationEffectManager jobId={selectedJob} autoAdd={true}>
      {showProjectSuggestionPopup && (
        <ProjectSuggestionPanel
          isPopup={true}
          onClose={() => setShowProjectSuggestionPopup(false)}
          onAddProject={(project) => {
            dispatch(addProjectWithData(project));
            // Update project với dữ liệu
          }}
        />
      )}

      <div className="topbar-toolbar">
        <Button
          className="topbar-btn"
          icon={<UploadIcon size={16} />}
          onClick={() => setShowImportModal(true)}
          title="Import CV từ PDF hoặc JSON"
        >
          Import CV
        </Button>

        <Button className="topbar-btn" icon={<DownloadIcon size={16} />} onClick={handleExportCV} title="Tải file CV JSON">
          Export CV
        </Button>

        <Button
          className={showJobBoard ? "topbar-btn active" : "topbar-btn"}
          icon={<Briefcase size={16} />}
          onClick={() => setShowJobBoard(!showJobBoard)}
          title="Job Board"
        >
          Jobs <Tag color="red">{jobs.length}</Tag>
        </Button>
      </div>

      {showJobBoard && (
        <div className="job-board-wrapper">
          <JobBoard
            onSelectJobForCV={(jobId) => {
              // Chọn job để tạo CV
              const job = jobs.find((j) => j.id === jobId);
              if (job) {
                // Tự động set job description để generate CV
                // Bạn có thể thêm logic để chuyển JD vào CV
              }
              setShowJobBoard(false);
            }}
            onCheckATS={(jobId) => {
              // Check ATS cho job
              const job = jobs.find((j) => j.id === jobId);
              if (job) {
                // Mở ATS check drawer với JD của job
              }
            }}
          />
        </div>
      )}
      <div className="app">
        <Header
          onManualGenerate={handleManualGenerate}
          onExportPDF={handleExportPDF}
          onPreview={handlePreview}
          onSendEmail={handleSendEmail}
          onProjectSuggestion={() => setShowProjectSuggestionPopup(true)}
          onOpenAI={() => setShowAIModal(true)}
          isGenerating={isGenerating}
          selectedJob={selectedJob}
        />
        <main className="app-main">
          <div className="container">
            <div className="cv-form">
              <div className="dash-layout">
                <nav className="dash-sidebar">
                  <div className="dash-sidebar-title">Nội dung CV</div>
                  {navItems.map((item) => (
                    <button
                      key={item.key}
                      className={`dash-nav-item${
                        activeSection === item.key ? " active" : ""
                      }`}
                      onClick={() => dispatch(setActiveSection(item.key))}
                    >
                      <span className="dash-nav-icon">{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="dash-content">
              {/* ===== MỤC: CÔNG VIỆC & AI ===== */}
              {activeSection === "job" && (
                <>
              {/* Job Selection */}
              <div className="job-selector">
                <JobGrid
                  selectedJob={selectedJob}
                  onSelectJob={(jobId) => dispatch(setSelectedJob(jobId))}
                  title="Chọn vị trí công việc"
                  showSearch={true}
                  compact={false}
                  showDetails={false}
                  columns={3}
                />
                {currentJob && (
                  <div className="job-description">
                    <p>
                      {currentJob.icon} {currentJob.description}
                    </p>
                    <div className="required-skills">
                      <strong>Kỹ năng yêu cầu:</strong>
                      {currentJob.requiredSkills.map((skill) => (
                        <Tag key={skill} color="geekblue">
                          {skill}
                        </Tag>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* AI Generated Content Preview */}
              {showPreview && cvData.objective && (
                <div className="ai-panel">
                  <div className="ai-panel-header">
                    <Brain className="ai-icon" />
                    <h2>✨ Nội dung đã được tạo tự động</h2>
                    <Button
                      type="text"
                      onClick={() => dispatch(setShowPreview(false))}
                    >
                      ✕
                    </Button>
                  </div>
                  <div className="ai-content">
                    <div className="content-section">
                      <h4>🎯 Mục tiêu nghề nghiệp</h4>
                      <p>{cvData.objective}</p>
                    </div>
                    <div className="content-section">
                      <h4>📝 Tóm tắt</h4>
                      <p>{cvData.summary}</p>
                    </div>
                    <div className="content-section">
                      <h4>🛠️ Kỹ năng đề xuất</h4>
                      <div className="skill-tags">
                        {cvData.skills.slice(0, 10).map((skill, index) => (
                          <Tag key={index}>{skill.name}</Tag>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="ai-note">
                    💡 Nội dung đã được tự động điền vào form. Bạn có thể chỉnh
                    sửa lại nếu cần.
                  </div>
                </div>
              )}
                </>
              )}

              {/* ===== MỤC: THÔNG TIN CÁ NHÂN ===== */}
              {activeSection === "personal" && (
                <>
              <div className="personal-info-avatar-section">
                <AvatarUpload
                  onAvatarChange={(avatar) =>
                    dispatch(
                      updatePersonalInfo({ field: "avatar", value: avatar })
                    )
                  }
                  currentAvatar={cvData.personalInfo.avatar}
                  size={120}
                />
              </div>

              {/* Personal Info */}
              <div className="personal-info-header">
                <h2>Thông tin cá nhân</h2>
                <Space>
                  <Checkbox
                    checked={savePersonalInfo}
                    onChange={(e) => setSavePersonalInfo(e.target.checked)}
                    title="Khi bật, mọi thay đổi ở mục Thông tin cá nhân sẽ được lưu vào thiết bị và khôi phục sau khi tải lại trang."
                  >
                    Lưu trạng thái cuối
                  </Checkbox>
                  <Button
                    danger
                    size="small"
                    icon={<Trash2 size={14} />}
                    disabled={!savePersonalInfo}
                    onClick={async () => {
                      await personalInfoDBS.remove();
                      setSavePersonalInfo(false);
                      message.success("Đã xóa bản lưu đã lưu (bỏ tự lưu).");
                    }}
                  >
                    Clear
                  </Button>
                  <Button
                    type="default"
                    icon={<User size={16} />}
                    danger={showPersonalInfoSelector}
                    onClick={() => dispatch(togglePersonalInfoSelector())}
                  >
                    {showPersonalInfoSelector ? "Đóng" : "Chọn mẫu"}
                  </Button>
                </Space>
              </div>

              {showPersonalInfoSelector && (
                <div className="personal-info-selector-wrapper">
                  <PersonalInfoSelector
                    onSelect={handleSelectPersonalInfoTemplate}
                    currentName={cvData.personalInfo.fullName}
                    currentTitle={cvData.personalInfo.title}
                    onClose={() => dispatch(togglePersonalInfoSelector())}
                  />
                </div>
              )}

              <div className="form-grid">
                <Input
                  placeholder="Họ và tên *"
                  value={cvData.personalInfo.fullName}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "fullName",
                        value: e.target.value,
                      })
                    )
                  }
                  required
                />
                <Input
                  placeholder="Chức danh"
                  value={cvData.personalInfo.title}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "title",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={cvData.personalInfo.email}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "email",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  type="tel"
                  placeholder="Số điện thoại"
                  value={cvData.personalInfo.phone}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "phone",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="Địa chỉ"
                  value={cvData.personalInfo.address}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "address",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="Website"
                  value={cvData.personalInfo.website || ""}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "website",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="LinkedIn"
                  value={cvData.personalInfo.linkedin || ""}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "linkedin",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="GitHub"
                  value={cvData.personalInfo.github || ""}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "github",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="Ngày sinh (VD: 1995-06-15)"
                  value={cvData.personalInfo.birthdate || ""}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "birthdate",
                        value: e.target.value,
                      })
                    )
                  }
                />
                <Input
                  placeholder="Giới tính"
                  value={cvData.personalInfo.gender || ""}
                  onChange={(e) =>
                    dispatch(
                      updatePersonalInfo({
                        field: "gender",
                        value: e.target.value,
                      })
                    )
                  }
                />
              </div>
                </>
              )}

              {/* ===== MỤC: MỤC TIÊU & TÓM TẮT ===== */}
              {activeSection === "objective" && (
              <div className="form-grid">
                <div>
                  <h2>Mục tiêu nghề nghiệp</h2>
                  <Input.TextArea
                    placeholder="Mục tiêu nghề nghiệp của bạn..."
                    value={cvData.objective}
                    onChange={(e) => dispatch(setObjective(e.target.value))}
                    rows={4}
                  />
                  {cvData.objective && (
                    <span className="auto-badge">✅ Tự động</span>
                  )}
                </div>
                <div>
                  <h2>Tóm tắt</h2>
                  <Input.TextArea
                    placeholder="Tóm tắt về bản thân..."
                    value={cvData.summary}
                    onChange={(e) => dispatch(setSummary(e.target.value))}
                    rows={4}
                  />
                  {cvData.summary && (
                    <span className="auto-badge">✅ Tự động</span>
                  )}
                </div>
              </div>
              )}

              {/* ===== MỤC: HỌC VẤN ===== */}
              {activeSection === "education" && (
              <>
              <h2>Học vấn</h2>
              <ListEducation
                educations={cvData.education}
                onUpdate={(id, field, value) =>
                  dispatch(updateEducation({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeEducation(id))}
                onAdd={() => dispatch(addEducation())}
                onSelectTemplate={() => dispatch(toggleEducationSelector())}
                showTemplateSelector={showEducationSelector}
              />

              {showEducationSelector && (
                <div className="education-selector-wrapper">
                  <EducationSelector
                    onSelect={handleSelectEducationTemplate}
                    currentInstitution={
                      cvData.education[cvData.education.length - 1]?.institution
                    }
                    currentDegree={
                      cvData.education[cvData.education.length - 1]?.degree
                    }
                    onClose={() => {
                      dispatch(toggleEducationSelector());
                    }}
                  />
                </div>
              )}
              </>
              )}

              {/* ===== MỤC: KINH NGHIỆM ===== */}
              {activeSection === "experience" && (
              <>
              <div className="experience-section">
                <div className="experience-header">
                  <h2>Kinh nghiệm làm việc</h2>
                  <div className="experience-actions">
                    <Button
                      icon={<Briefcase size={16} />}
                      onClick={() => dispatch(toggleExperienceSelector())}
                    >
                      {showExperienceSelector ? "Đóng" : "Chọn mẫu"}
                    </Button>
                  </div>
                </div>

                {showExperienceSelector && (
                  <div className="experience-selector-wrapper">
                    <ExperienceSelector
                      onSelect={handleSelectExperienceTemplate}
                      currentCompany={
                        cvData.experience[cvData.experience.length - 1]?.company
                      }
                      currentPosition={
                        cvData.experience[cvData.experience.length - 1]
                          ?.position
                      }
                      onClose={() => dispatch(toggleExperienceSelector())}
                    />
                  </div>
                )}

                {cvData.experience.map((exp) => (
                  <div key={exp.id} className="section-item">
                    <div className="form-grid">
                      <Input
                        placeholder="Công ty"
                        value={exp.company}
                        onChange={(e) =>
                          dispatch(
                            updateExperience({
                              id: exp.id,
                              field: "company",
                              value: e.target.value,
                            })
                          )
                        }
                      />
                      <Input
                        placeholder="Vị trí"
                        value={exp.position}
                        onChange={(e) =>
                          dispatch(
                            updateExperience({
                              id: exp.id,
                              field: "position",
                              value: e.target.value,
                            })
                          )
                        }
                      />
                      <DatePicker
                        placeholder="Ngày bắt đầu"
                        value={exp.startDate ? dayjs(exp.startDate) : null}
                        onChange={(d) =>
                          dispatch(
                            updateExperience({
                              id: exp.id,
                              field: "startDate",
                              value: d ? d.format("YYYY-MM-DD") : "",
                            })
                          )
                        }
                      />
                      <DatePicker
                        placeholder="Ngày kết thúc"
                        value={exp.endDate ? dayjs(exp.endDate) : null}
                        onChange={(d) =>
                          dispatch(
                            updateExperience({
                              id: exp.id,
                              field: "endDate",
                              value: d ? d.format("YYYY-MM-DD") : "",
                            })
                          )
                        }
                      />
                    </div>
                    <Input.TextArea
                      placeholder="Mô tả công việc..."
                      value={exp.description}
                      onChange={(e) =>
                        dispatch(
                          updateExperience({
                            id: exp.id,
                            field: "description",
                            value: e.target.value,
                          })
                        )
                      }
                      rows={3}
                    />
                    <Button
                      danger
                      icon={<Trash2 size={16} />}
                      onClick={() => dispatch(removeExperience(exp.id))}
                    >
                      Xóa
                    </Button>
                  </div>
                ))}
                <Button
                  icon={<Plus size={16} />}
                  onClick={() => dispatch(addExperience())}
                >
                  Thêm kinh nghiệm
                </Button>
              </div>
              </>
              )}

              {/* ===== MỤC: KỸ NĂNG ===== */}
              {activeSection === "skills" && (
              <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: 0 }}>Kỹ năng</h2>
                <Space>
                  <Button icon={<Plus size={16} />} onClick={() => dispatch(addSkill())}>
                    Thêm kỹ năng
                  </Button>
                  <Button icon={<Wrench size={16} />} onClick={() => setShowSkillSelector(!showSkillSelector)}>
                    {showSkillSelector ? 'Đóng' : 'Chọn mẫu'}
                  </Button>
                </Space>
              </div>

              {showSkillSelector && (
                <div className="award-selector-wrapper">
                  <SkillSelector
                    existingNames={cvData.skills.map((s) => s.name)}
                    onSelect={handleSelectSkill}
                    onClose={() => setShowSkillSelector(false)}
                  />
                </div>
              )}

              <div className="skills-container">
                {cvData.skills.map((skill) => (
                  <SkillItem
                    key={skill.id}
                    skill={skill}
                    onUpdate={(id, field, value) =>
                      dispatch(updateSkill({ id, field, value }))
                    }
                    onRemove={(id) => dispatch(removeSkill(id))}
                    isAutoFilled={skill.name ? true : false}
                    showLevel={true}
                    showCategory={false}
                    compact={false}
                  />
                ))}
                {cvData.skills.length === 0 && (
                  <div style={{ textAlign: 'center', color: '#999', padding: 16 }}>
                    Chưa có kỹ năng. Bấm "Thêm kỹ năng" hoặc "Chọn mẫu" để thêm.
                  </div>
                )}
              </div>
              </>
              )}

              {/* ===== MỤC: DỰ ÁN ===== */}
              {activeSection === "projects" && (
              <>
              <ListProjects
                projects={cvData.projects}
                onUpdate={(id, field, value) =>
                  dispatch(updateProject({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeProject(id))}
                onAdd={() => dispatch(addProject())}
                onSelectTemplate={() => dispatch(toggleProjectSelector())}
                showTemplateSelector={showProjectSelector}
              />

              {showProjectSelector && (
                <div className="project-selector-wrapper">
                  <ProjectSelector
                    onSelect={handleSelectProjectTemplate}
                    currentProjectName={
                      cvData.projects[cvData.projects.length - 1]?.name
                    }
                    onClose={() => dispatch(toggleProjectSelector())}
                  />
                </div>
              )}
              </>
              )}

              {/* ===== MỤC: CHỨNG CHỈ ===== */}
              {activeSection === "certifications" && (
              <>
              <ListCertifications
                certifications={cvData.certifications}
                onUpdate={(id, field, value) =>
                  dispatch(updateCertification({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeCertification(id))}
                onAdd={() => dispatch(addCertification())}
                onSelectTemplate={() => dispatch(toggleCertificationSelector())}
                showTemplateSelector={showCertificationSelector}
              />

              {showCertificationSelector && (
                <div className="certification-selector-wrapper">
                  <CertificationSelector
                    onSelect={handleSelectCertificationTemplate}
                    onClose={() => dispatch(toggleCertificationSelector())}
                  />
                </div>
              )}
              </>
              )}

              {/* ===== MỤC: DANH HIỆU & GIẢI THƯỞNG ===== */}
              {activeSection === "awards" && (
              <>
              <ListAwards
                awards={cvData.awards}
                onUpdate={(id, field, value) =>
                  dispatch(updateAward({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeAward(id))}
                onAdd={() => dispatch(addAward())}
                onSelectTemplate={() => dispatch(toggleAwardSelector())}
                showTemplateSelector={showAwardSelector}
              />

              {showAwardSelector && (
                <div className="award-selector-wrapper">
                  <AwardSelector
                    onSelect={handleSelectAwardTemplate}
                    onClose={() => dispatch(toggleAwardSelector())}
                  />
                </div>
              )}
              </>
              )}

              {/* ===== MỤC: NGÔN NGỮ ===== */}
              {activeSection === "languages" && (
              <>
              <ListLanguages
                languages={cvData.languages}
                onUpdate={(id, field, value) =>
                  dispatch(updateLanguage({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeLanguage(id))}
                onAdd={() => dispatch(addLanguage())}
                onSelectTemplate={() => {
                  setShowLanguageSelector(!showLanguageSelector);
                  setIsLanguageSelectorOpen(!isLanguageSelectorOpen);
                }}
                showTemplateSelector={isLanguageSelectorOpen}
              />

              {showLanguageSelector && (
                <div className="language-selector-wrapper">
                  <LanguageSelector
                    onSelect={handleSelectLanguageTemplate}
                    currentLanguage={
                      cvData.languages[cvData.languages.length - 1]?.name
                    }
                    onClose={() => {
                      setShowLanguageSelector(false);
                      setIsLanguageSelectorOpen(false);
                    }}
                  />
                </div>
              )}
              </>
              )}

              {/* ===== MỤC: SỞ THÍCH ===== */}
              {activeSection === "hobbies" && (
              <>
              <ListHobbies
                hobbies={cvData.hobbies}
                onUpdate={(id, field, value) =>
                  dispatch(updateHobby({ id, field, value }))
                }
                onRemove={(id) => dispatch(removeHobby(id))}
                onAdd={() => {
                  dispatch(addHobby());
                  setShowHobbySelector(true);
                  setIsHobbySelectorOpen(true);
                }}
                onSelectTemplate={() => {
                  setShowHobbySelector(!showHobbySelector);
                  setIsHobbySelectorOpen(!isHobbySelectorOpen);
                }}
                showTemplateSelector={isHobbySelectorOpen}
              />

              {showHobbySelector && (
                <div className="hobby-selector-wrapper">
                  <HobbySelector
                    onSelect={handleSelectHobbyTemplate}
                    currentHobbyName={
                      cvData.hobbies[cvData.hobbies.length - 1]?.name
                    }
                    onClose={() => {
                      setShowHobbySelector(false);
                      setIsHobbySelectorOpen(false);
                    }}
                  />
                </div>
              )}
              </>
              )}
                </div>
              </div>
            </div>
          </div>
          <AppFooter />
        </main>

        {/* Template Selector Modal */}
        {showTemplateSelector && (
          <TemplateSelector
            selectedTemplate={selectedTemplate as TemplateType}
            onSelect={(template) => {
              dispatch(setSelectedTemplate(template));
              setActiveCustomLayout(null);
            }}
            onClose={() => dispatch(toggleTemplateSelector())}
            colors={cvTheme}
            onColorChange={(colors) => {
              if (colors) {
                dispatch(setCVColor(colors));
              } else {
                dispatch(resetCVColor());
              }
            }}
            customLayouts={customLayouts}
            activeCustomId={activeCustomLayout?.id ?? null}
            onSelectCustom={(layout) => {
              setActiveCustomLayout(layout);
              // Đặt template mặc định để kiểu card mẫu thường không bị nhầm là đang chọn.
              dispatch(setSelectedTemplate('minimal2col'));
              toggleTemplateSelector();
            }}
            onSaveCustom={(layout) => {
              const slug = layout.name
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9à-ſ]+/gi, '-')
                .replace(/^-+|-+$/g, '')
                .slice(0, 30) || `custom-${Date.now()}`;
              const config: CustomLayoutConfig = { id: `custom:${slug}`, ...layout };
              setCustomLayouts((prev) => [...prev, config]);
            }}
            onDeleteCustom={(id) => {
              setCustomLayouts((prev) => prev.filter((l) => l.id !== id));
              if (activeCustomLayout?.id === id) setActiveCustomLayout(null);
            }}
          />
        )}

        {showPreviewModal && (
          <PreviewModal
            isOpen={showPreviewModal}
            onClose={() => setShowPreviewModal(false)}
            data={cvData}
            templateId={selectedTemplate as TemplateType}
            colors={cvTheme}
            customLayout={activeCustomLayout}
            onExportPDF={handleExportPDF}
          />
        )}
        {showEmailModal && (
          <EmailModal
            isOpen={showEmailModal}
            onClose={() => {
              setShowEmailModal(false);
              setPdfBlobForEmail(undefined);
            }}
            cvData={cvData}
            pdfBlob={pdfBlobForEmail}
            activeJob={activeJob}
          />
        )}

        {showAIModal && (
          <AIPromptModal
            isOpen={showAIModal}
            onClose={() => setShowAIModal(false)}
          />
        )}

        {showImportModal && (
          <ImportModal
            isOpen={showImportModal}
            onClose={() => setShowImportModal(false)}
            onImportJSON={handleImportCV}
            onImportPDF={() => {
              // Đóng modal chọn nguồn, mở AI Assistant để xử lý PDF.
              setShowImportModal(false);
              setShowAIModal(true);
            }}
          />
        )}
      </div>
    </EducationEffectManager>
  );
}

export default App;
