import { configureStore } from '@reduxjs/toolkit';
import epicsReducer from '@/features/epics/epicsSlice';
import iterationsReducer from '@/features/iterations/iterationsSlice';

export const store = configureStore({
  reducer: {
    epics: epicsReducer,
    iterations: iterationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
