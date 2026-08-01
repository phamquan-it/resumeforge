// src/store/slices/uiSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const CV_COLOR_STORAGE_KEY = 'cv_color_theme';

interface StoredCVColor {
  primary: string;
  accent: string;
}

/** Đọc màu CV đã lưu từ localStorage (nếu có). */
function readStoredCVColor(): StoredCVColor | null {
  try {
    const raw = localStorage.getItem(CV_COLOR_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCVColor;
    if (parsed && typeof parsed.primary === 'string' && typeof parsed.accent === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export type CVSection =
  | 'job'
  | 'personal'
  | 'objective'
  | 'education'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'awards'
  | 'languages'
  | 'hobbies';

interface UIState {
  showExperienceSelector: boolean;
  showEducationSelector: boolean;
  showProjectSelector: boolean;
  showCertificationSelector: boolean;
  showAwardSelector: boolean;
  showTemplateSelector: boolean;
  showPersonalInfoSelector: boolean;
  selectedTemplate: string;
  activeSection: CVSection;
  cvPrimaryColor: string | null;
  cvAccentColor: string | null;
}

const storedCVColor = readStoredCVColor();

const initialState: UIState = {
  showExperienceSelector: false,
  showEducationSelector: false,
  showProjectSelector: false,
  showCertificationSelector: false,
  showAwardSelector: false,
  showTemplateSelector: false,
  showPersonalInfoSelector: false,
  selectedTemplate: 'minimal2col',
  activeSection: 'job',
  cvPrimaryColor: storedCVColor?.primary ?? null,
  cvAccentColor: storedCVColor?.accent ?? null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleExperienceSelector: (state) => {
      state.showExperienceSelector = !state.showExperienceSelector;
    },
    setExperienceSelector: (state, action: PayloadAction<boolean>) => {
      state.showExperienceSelector = action.payload;
    },
    toggleEducationSelector: (state) => {
      state.showEducationSelector = !state.showEducationSelector;
    },
    setEducationSelector: (state, action: PayloadAction<boolean>) => {
      state.showEducationSelector = action.payload;
    },
    toggleProjectSelector: (state) => {
      state.showProjectSelector = !state.showProjectSelector;
    },
    setProjectSelector: (state, action: PayloadAction<boolean>) => {
      state.showProjectSelector = action.payload;
    },
    toggleCertificationSelector: (state) => {
      state.showCertificationSelector = !state.showCertificationSelector;
    },
    setCertificationSelector: (state, action: PayloadAction<boolean>) => {
      state.showCertificationSelector = action.payload;
    },
    toggleAwardSelector: (state) => {
      state.showAwardSelector = !state.showAwardSelector;
    },
    setAwardSelector: (state, action: PayloadAction<boolean>) => {
      state.showAwardSelector = action.payload;
    },
    toggleTemplateSelector: (state) => {
      state.showTemplateSelector = !state.showTemplateSelector;
    },
    setTemplateSelector: (state, action: PayloadAction<boolean>) => {
      state.showTemplateSelector = action.payload;
    },
    togglePersonalInfoSelector: (state) => {
      state.showPersonalInfoSelector = !state.showPersonalInfoSelector;
    },
    setPersonalInfoSelector: (state, action: PayloadAction<boolean>) => {
      state.showPersonalInfoSelector = action.payload;
    },
    setSelectedTemplate: (state, action: PayloadAction<string>) => {
      state.selectedTemplate = action.payload;
    },
    setCVColor: (
      state,
      action: PayloadAction<{ primary: string; accent: string }>
    ) => {
      state.cvPrimaryColor = action.payload.primary;
      state.cvAccentColor = action.payload.accent;
      try {
        localStorage.setItem(
          CV_COLOR_STORAGE_KEY,
          JSON.stringify({ primary: action.payload.primary, accent: action.payload.accent })
        );
      } catch {
        // bỏ qua lỗi lưu trữ
      }
    },
    resetCVColor: (state) => {
      state.cvPrimaryColor = null;
      state.cvAccentColor = null;
      try {
        localStorage.removeItem(CV_COLOR_STORAGE_KEY);
      } catch {
        // bỏ qua lỗi lưu trữ
      }
    },
    setActiveSection: (state, action: PayloadAction<CVSection>) => {
      state.activeSection = action.payload;
    },
    closeAllSelectors: (state) => {
      state.showExperienceSelector = false;
      state.showEducationSelector = false;
      state.showProjectSelector = false;
      state.showCertificationSelector = false;
      state.showAwardSelector = false;
      state.showTemplateSelector = false;
      state.showPersonalInfoSelector = false;
    },
  },
});

export const {
  toggleExperienceSelector,
  setExperienceSelector,
  toggleEducationSelector,
  setEducationSelector,
  toggleProjectSelector,
  setProjectSelector,
  toggleCertificationSelector,
  setCertificationSelector,
  toggleAwardSelector,
  setAwardSelector,
  toggleTemplateSelector,
  setTemplateSelector,
  togglePersonalInfoSelector,
  setPersonalInfoSelector,
  setSelectedTemplate,
  setCVColor,
  resetCVColor,
  setActiveSection,
  closeAllSelectors,
} = uiSlice.actions;

export default uiSlice.reducer;
