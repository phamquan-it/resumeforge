// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import cvReducer from './slices/cvSlice';
import uiReducer from './slices/uiSlice';
import jobReducer from './slices/jobSlice';
import rulesReducer from './slices/rulesSlice';
export const store = configureStore({
  reducer: {
    cv: cvReducer,
    ui: uiReducer,
    jobs: jobReducer,
    rules: rulesReducer,
  },
//  devTools: process.env.NODE_ENV !== 'production',
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
