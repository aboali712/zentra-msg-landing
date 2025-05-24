import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  user: {},
  error: "", // for error message
  loading: false,
  success: false,
  errorMsg: false, // for error
};

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    apiError(state, action) {
      state.error = action.payload;
      state.loading = false;
      state.success = false;
      state.errorMsg = true;
    },
    registerSuccess(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.success = true;
      state.errorMsg = false;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    resetRegisterFlag(state) {
      state.error = null;
      state.success = false;
      state.loading = false;
      state.errorMsg = false;
    },
  },
});

export const { apiError, registerSuccess, setLoading, resetRegisterFlag } =
  registerSlice.actions;

export default registerSlice.reducer;
