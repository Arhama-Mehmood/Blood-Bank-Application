import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,          // { uid, email, displayName, ... }
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    startLoading: (state) => { state.loading = true; state.error = null; },
    loginSuccess: (state, action) => { state.user = action.payload; state.loading = false; },
    logoutSuccess: (state) => { state.user = null; state.loading = false; },
    setError: (state, action) => { state.error = action.payload; state.loading = false; },
  },
});

export const { startLoading, loginSuccess, logoutSuccess, setError } = authSlice.actions;
export default authSlice.reducer;
