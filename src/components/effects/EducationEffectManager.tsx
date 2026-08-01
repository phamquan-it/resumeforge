// src/components/EducationEffectManager.tsx
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { EducationEffectListener } from '../../utils/listeners/educationEffectListener';
import { addMultipleEducation } from '../../store/slices/cvSlice';

interface EducationEffectManagerProps {
  jobId?: string;
  autoAdd: boolean;
  children?: React.ReactNode;
}

export const EducationEffectManager: React.FC<EducationEffectManagerProps> = ({
  jobId,
  autoAdd = true,
  children
}) => {
  const dispatch = useAppDispatch();
  const educations = useAppSelector((state) => state.cv.data.education);
  const listener = EducationEffectListener.getInstance();

  useEffect(() => {
    if (!autoAdd) return;
    if (educations.length > 0) return;

    // Thêm education tự động
    const newEducations = listener.getEducation(educations, jobId);
    if (newEducations.length > 0) {
      dispatch(addMultipleEducation(newEducations));
    }
  }, [educations.length, jobId, autoAdd, dispatch]);

  return <>{children}</>;
};

// Custom hook để sử dụng effect
export const useEducationEffect = (jobId?: string) => {
  const dispatch = useAppDispatch();
  const educations = useAppSelector((state) => state.cv.data.education);
  const listener = EducationEffectListener.getInstance();

  const addEducationEffect = () => {
    const newEducations = listener.getEducation(educations, jobId);
    if (newEducations.length > 0) {
      dispatch(addMultipleEducation(newEducations));
      return newEducations;
    }
    return [];
  };

  const addEducationByJob = (jobId: string) => {
    const newEducations = listener.getEducationByJob(jobId);
    if (newEducations.length > 0) {
      dispatch(addMultipleEducation(newEducations));
      return newEducations;
    }
    return [];
  };

  const clearAndAddEducation = (jobId?: string) => {
    // Xóa education hiện tại và thêm mới
    // dispatch(clearEducation());
    const newEducations = listener.getEducation([], jobId);
    if (newEducations.length > 0) {
      dispatch(addMultipleEducation(newEducations));
      return newEducations;
    }
    return [];
  };

  return {
    addEducationEffect,
    addEducationByJob,
    clearAndAddEducation,
    educations,
    hasEducation: educations.length > 0,
  };
};

export default EducationEffectManager;
