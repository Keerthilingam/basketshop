import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  user: null,
  isLoading: false,
  isError: false,
  message: '',
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    // Add async thunks here later
  },
});

export const { reset } = userSlice.actions;
export default userSlice.reducer;