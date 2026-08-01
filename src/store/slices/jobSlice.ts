// src/store/slices/jobSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { sampleJobs } from '../../data/sampleJobs';

export interface SavedJob {
  id: string;
  title: string;
  company: string;
  description: string;
  technologies: string[];
  requiredSkills: string[];
  keywords: string[];
  source: string;
  url?: string;
  salary?: string;
  location?: string;
  dateSaved: string;
  dateApplied?: string;
  status: 'saved' | 'applied' | 'interviewing' | 'rejected' | 'offered';
  notes?: string;
  atsScore?: number;
  cvGenerated?: boolean;
  cvId?: string;
}

interface JobState {
  jobs: SavedJob[];
  selectedJobId: string | null;
  filter: {
    status: string | 'all';
    source: string | 'all';
    search: string;
  };
}

const initialState: JobState = {
  jobs: [],
  selectedJobId: null,
  filter: {
    status: 'all',
    source: 'all',
    search: '',
  },
};

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    // Thêm job mới
    addJob: (state, action: PayloadAction<Omit<SavedJob, 'id' | 'dateSaved'>>) => {
      const newJob: SavedJob = {
        ...action.payload,
        id: `job-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        dateSaved: new Date().toISOString(),
      };
      state.jobs.unshift(newJob);
    },

    // Load sample jobs
    loadSampleJobs: (state) => {
      // Chỉ load nếu chưa có jobs
      if (state.jobs.length > 0) return;
      
      const sampleJobsWithIds: SavedJob[] = sampleJobs.map((job, index) => ({
        ...job,
        id: `sample-job-${index + 1}-${Date.now()}`,
        dateSaved: new Date(Date.now() - index * 86400000).toISOString(), // Mỗi job cách nhau 1 ngày
      }));
      
      state.jobs = sampleJobsWithIds;
    },

    // Cập nhật job
    updateJob: (state, action: PayloadAction<{ id: string; data: Partial<SavedJob> }>) => {
      const { id, data } = action.payload;
      const job = state.jobs.find(j => j.id === id);
      if (job) {
        Object.assign(job, data);
      }
    },

    // Xóa job
    deleteJob: (state, action: PayloadAction<string>) => {
      state.jobs = state.jobs.filter(j => j.id !== action.payload);
    },

    // Chọn job
    selectJob: (state, action: PayloadAction<string>) => {
      state.selectedJobId = action.payload;
    },

    // Cập nhật status
    updateJobStatus: (state, action: PayloadAction<{ id: string; status: SavedJob['status'] }>) => {
      const { id, status } = action.payload;
      const job = state.jobs.find(j => j.id === id);
      if (job) {
        job.status = status;
        if (status === 'applied') {
          job.dateApplied = new Date().toISOString();
        }
      }
    },

    // Cập nhật ATS score
    updateJobATSScore: (state, action: PayloadAction<{ id: string; score: number }>) => {
      const { id, score } = action.payload;
      const job = state.jobs.find(j => j.id === id);
      if (job) {
        job.atsScore = score;
      }
    },

    // Set filter
    setJobFilter: (state, action: PayloadAction<Partial<JobState['filter']>>) => {
      Object.assign(state.filter, action.payload);
    },

    // Clear all jobs
    clearJobs: (state) => {
      state.jobs = [];
    },

    // Import jobs from JSON
    importJobs: (state, action: PayloadAction<SavedJob[]>) => {
      state.jobs = action.payload;
    },
  },
});

export const {
  addJob,
  updateJob,
  deleteJob,
  selectJob,
  updateJobStatus,
  updateJobATSScore,
  setJobFilter,
  clearJobs,
  importJobs,
  loadSampleJobs,
} = jobSlice.actions;

export default jobSlice.reducer;
