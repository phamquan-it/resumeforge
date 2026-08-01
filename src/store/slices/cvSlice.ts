// src/store/slices/cvSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  CVData,
  Education,
  Experience,
  PersonalInfo,
  Project,
  Skill,
  Certification,
  Award,
  Language,
  Hobby,
} from "../../types";
import { defaultCVData } from "../../data/default";

interface CVState {
  data: CVData;
  selectedJob: string;
  isGenerating: boolean;
  showPreview: boolean;
}

const initialState: CVState = {
  data: defaultCVData,
  selectedJob: "",
  isGenerating: false,
  showPreview: false,
};

const cvSlice = createSlice({
  name: "cv",
  initialState,
  reducers: {
    // Reset CV data
    resetCVData: (state) => {
      state.data = defaultCVData;
    },

    // Update personal info
    updatePersonalInfo: (
      state,
      action: PayloadAction<{ field: keyof PersonalInfo; value: string }>
    ) => {
      const { field, value } = action.payload;
      state.data.personalInfo[field] = value;
    },

    // Education reducers
    addEducation: (state) => {
      const newEducation: Education = {
        id: Date.now().toString(),
        institution: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        description: "",
      };
      state.data.education.push(newEducation);
    },

    updateEducation: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Education;
        value: string;
      }>
    ) => {
      const { id, field, value } = action.payload;
      const education = state.data.education.find((edu) => edu.id === id);
      if (education) {
        education[field] = value as never;
      }
    },

    removeEducation: (state, action: PayloadAction<string>) => {
      state.data.education = state.data.education.filter(
        (edu) => edu.id !== action.payload
      );
    },

    // Experience reducers
    addExperience: (state) => {
      const newExperience: Experience = {
        id: Date.now().toString(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
        achievements: [],
      };
      state.data.experience.push(newExperience);
    },

    updateExperience: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Experience;
        value: string | string[];
      }>
    ) => {
      const { id, field, value } = action.payload;
      const experience = state.data.experience.find((exp) => exp.id === id);
      if (experience) {
        experience[field] = value as never;
      }
    },

    removeExperience: (state, action: PayloadAction<string>) => {
      state.data.experience = state.data.experience.filter(
        (exp) => exp.id !== action.payload
      );
    },

    // Skill reducers
    addSkill: (state) => {
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: '',
        level: 3,
        category: '',
      };
      state.data.skills.push(newSkill);
    },

    addSkillWithData: (state, action: PayloadAction<Omit<Skill, 'id'>>) => {
      const preset = action.payload;
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: preset.name || '',
        level: preset.level ?? 3,
        category: preset.category || '',
      };
      state.data.skills.push(newSkill);
    },

    updateSkill: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Skill;
        value: string | number;
      }>
    ) => {
      const { id, field, value } = action.payload;
      const skill = state.data.skills.find((s) => s.id === id);
      if (skill) {
        skill[field] = value as never;
      }
    },

    removeSkill: (state, action: PayloadAction<string>) => {
      state.data.skills = state.data.skills.filter(
        (skill) => skill.id !== action.payload
      );
    },

    setSkills: (state, action: PayloadAction<Skill[]>) => {
      state.data.skills = action.payload;
    },

    // Project reducers
    addProject: (state) => {
      const newProject: Project = {
        id: Date.now().toString(),
        name: "",
        description: "",
        technologies: [],
        link: "",
      };
      state.data.projects.push(newProject);
    },

    updateProject: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Project;
        value: string | string[];
      }>
    ) => {
      const { id, field, value } = action.payload;
      const project = state.data.projects.find((p) => p.id === id);
      if (project) {
        project[field] = value as never;
      }
    },

    removeProject: (state, action: PayloadAction<string>) => {
      state.data.projects = state.data.projects.filter(
        (project) => project.id !== action.payload
      );
    },

    // Certification reducers
    addCertification: (state) => {
      const newCert: Certification = {
        id: Date.now().toString(),
        name: "",
        issuer: "",
        date: "",
        expiryDate: "",
        credentialId: "",
        url: "",
      };
      state.data.certifications.push(newCert);
    },

    updateCertification: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Certification;
        value: string;
      }>
    ) => {
      const { id, field, value } = action.payload;
      const cert = state.data.certifications.find((c) => c.id === id);
      if (cert) {
        cert[field] = value as never;
      }
    },

    removeCertification: (state, action: PayloadAction<string>) => {
      state.data.certifications = state.data.certifications.filter(
        (cert) => cert.id !== action.payload
      );
    },

    // Award reducers
    addAward: (state) => {
      const newAward: Award = {
        id: Date.now().toString(),
        name: "",
        organizer: "",
        year: "",
        description: "",
      };
      state.data.awards.push(newAward);
    },

    updateAward: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Award;
        value: string;
      }>
    ) => {
      const { id, field, value } = action.payload;
      const award = state.data.awards.find((a) => a.id === id);
      if (award) {
        award[field] = value as never;
      }
    },

    removeAward: (state, action: PayloadAction<string>) => {
      state.data.awards = state.data.awards.filter(
        (award) => award.id !== action.payload
      );
    },

    addAwardWithData: (state, action: PayloadAction<Award>) => {
      state.data.awards.push(action.payload);
    },

    // Language reducers
    addLanguage: (state) => {
      const newLang: Language = {
        id: Date.now().toString(),
        name: "",
        level: "Trung cấp",
        certificate: "",
        score: "",
      };
      state.data.languages.push(newLang);
    },

    updateLanguage: (
      state,
      action: PayloadAction<{
        id: string;
        field: keyof Language;
        value: string;
      }>
    ) => {
      const { id, field, value } = action.payload;
      const lang = state.data.languages.find((l) => l.id === id);
      if (lang) {
        lang[field] = value as never;
      }
    },

    removeLanguage: (state, action: PayloadAction<string>) => {
      state.data.languages = state.data.languages.filter(
        (lang) => lang.id !== action.payload
      );
    },

    // Hobby reducers
    addHobby: (state) => {
      const newHobby: Hobby = {
        id: Date.now().toString(),
        name: "",
        icon: "🎯",
        description: "",
      };
      state.data.hobbies.push(newHobby);
    },

    updateHobby: (
      state,
      action: PayloadAction<{ id: string; field: keyof Hobby; value: string }>
    ) => {
      const { id, field, value } = action.payload;
      const hobby = state.data.hobbies.find((h) => h.id === id);
      if (hobby) {
        hobby[field] = value as never;
      }
    },

    removeHobby: (state, action: PayloadAction<string>) => {
      state.data.hobbies = state.data.hobbies.filter(
        (hobby) => hobby.id !== action.payload
      );
    },

    // CV data bulk update
    setCVData: (state, action: PayloadAction<CVData>) => {
      state.data = action.payload;
    },

    // Job selection
    setSelectedJob: (state, action: PayloadAction<string>) => {
      state.selectedJob = action.payload;
    },

    // Generate state
    setGenerating: (state, action: PayloadAction<boolean>) => {
      state.isGenerating = action.payload;
    },

    setShowPreview: (state, action: PayloadAction<boolean>) => {
      state.showPreview = action.payload;
    },

    // Update objective & summary
    setObjective: (state, action: PayloadAction<string>) => {
      state.data.objective = action.payload;
    },

    setSummary: (state, action: PayloadAction<string>) => {
      state.data.summary = action.payload;
    },

    setTitle: (state, action: PayloadAction<string>) => {
      state.data.personalInfo.title = action.payload;
    },
    setPersonalInfo: (state, action: PayloadAction<PersonalInfo>) => {
      state.data.personalInfo = action.payload;
    },

    addEducationWithData: (state, action: PayloadAction<Education>) => {
      state.data.education.push(action.payload);
    },

    addMultipleEducation: (state, action: PayloadAction<Education[]>) => {
      state.data.education = [...state.data.education, ...action.payload];
    },

    clearEducation: (state) => {
      state.data.education = [];
    },
    addProjectWithData: (state, action: PayloadAction<Project>) => {
      state.data.projects.push(action.payload);
    },

    clearProjects: (state) => {
      state.data.projects = [];
    },
  },
});

// Export actions
export const {
  resetCVData,
  updatePersonalInfo,
  addEducation,
  updateEducation,
  removeEducation,
  addExperience,
  updateExperience,
  removeExperience,
  updateSkill,
  removeSkill,
  setSkills,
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
  addAwardWithData,
  addLanguage,
  updateLanguage,
  removeLanguage,
  addHobby,
  updateHobby,
  removeHobby,
  setCVData,
  setSelectedJob,
  setGenerating,
  setShowPreview,
  setObjective,
  setSummary,
  setTitle,
  setPersonalInfo,
  addEducationWithData,
  addMultipleEducation,
  clearEducation,
  addProjectWithData,
clearProjects

} = cvSlice.actions;

// Export reducer
export default cvSlice.reducer;
