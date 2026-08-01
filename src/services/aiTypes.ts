// src/services/aiTypes.ts
// Các kiểu dùng chung cho AI assistant (fake + thật).
import type { CVData } from '../types';
import type { SavedJob } from '../store/slices/jobSlice';

export interface AIContext {
  schema: string;
  currentCV: CVData;
  job?: SavedJob | null;
}

export interface AIResponse {
  kind: 'message' | 'cv_json';
  text: string;
  cv?: Partial<CVData>;
}
