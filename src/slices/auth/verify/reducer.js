import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  user: {},
  error: "", // for error message
  loading: false,
  success: false,
  errorMsg: false, // for error
};

const verifySlice = createSlice({
  name: "verify",
  initialState,
  reducers: {
    apiError(state, action) {
      state.error = action.payload;
      state.loading = false;
      state.success = false;
      state.errorMsg = true;
    },
    verifySuccess(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.success = true;
      state.errorMsg = false;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    resetVerifyFlag(state) {
      state.error = null;
      state.success = false;
      state.loading = false;
      state.errorMsg = false;
    },
  },
});

export const { apiError, verifySuccess, setLoading, resetVerifyFlag } =
  verifySlice.actions;

export default verifySlice.reducer;
