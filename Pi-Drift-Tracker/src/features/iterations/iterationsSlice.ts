import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Iteration } from '@/shared/types/common';
import { apiClient } from '@/shared/api/client';

interface IterationsState {
  items: Iteration[];
  loading: boolean;
  error: string | null;
}

const initialState: IterationsState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchIterations = createAsyncThunk(
  'iterations/fetchIterations',
  async () => {
    return await apiClient.get<Iteration[]>('/iterations');
  }
);

const iterationsSlice = createSlice({
  name: 'iterations',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIterations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIterations.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchIterations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch iterations';
      });
  },
});

export default iterationsSlice.reducer;
