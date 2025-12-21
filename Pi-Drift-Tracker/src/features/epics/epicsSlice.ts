import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Epic } from '@/shared/types/common';
import { apiClient } from '@/shared/api/client';

interface EpicsState {
  items: Epic[];
  selectedEpic: Epic | null;
  loading: boolean;
  error: string | null;
  filters: {
    team: string;
    search: string;
  };
}

const initialState: EpicsState = {
  items: [],
  selectedEpic: null,
  loading: false,
  error: null,
  filters: {
    team: 'all',
    search: '',
  },
};

// Async thunks
export const fetchEpics = createAsyncThunk(
  'epics/fetchEpics',
  async (params: { team?: string; search?: string }) => {
    const queryParams = new URLSearchParams();
    if (params.team && params.team !== 'all') queryParams.append('team', params.team);
    if (params.search) queryParams.append('search', params.search);

    const query = queryParams.toString();
    return await apiClient.get<Epic[]>(`/epics${query ? `?${query}` : ''}`);
  }
);

export const fetchEpicById = createAsyncThunk(
  'epics/fetchEpicById',
  async (id: string) => {
    return await apiClient.get<Epic>(`/epics/${id}`);
  }
);

const epicsSlice = createSlice({
  name: 'epics',
  initialState,
  reducers: {
    setTeamFilter: (state, action: PayloadAction<string>) => {
      state.filters.team = action.payload;
    },
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
    },
    clearSelectedEpic: (state) => {
      state.selectedEpic = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all epics
      .addCase(fetchEpics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEpics.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEpics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch epics';
      })
      // Fetch epic by ID
      .addCase(fetchEpicById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEpicById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEpic = action.payload;
      })
      .addCase(fetchEpicById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch epic details';
      });
  },
});

export const { setTeamFilter, setSearchFilter, clearSelectedEpic } = epicsSlice.actions;
export default epicsSlice.reducer;
