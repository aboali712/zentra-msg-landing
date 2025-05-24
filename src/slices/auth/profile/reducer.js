import { createSlice } from "@reduxjs/toolkit";
import { fetchUserProfile, editProfile } from "./thunk";

// Get initial user data from session storage if available
const getInitialUser = () => {
  const authUser = sessionStorage.getItem("authUser");
  if (authUser) {
    const userData = JSON.parse(authUser);
    return {
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      image: userData.image,
      is_active: userData.is_active,
    };
  }
  return null;
};

const initialState = {
  user: getInitialUser(),
  loading: false,
  error: null,
  success: false,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    reset: (state) => {
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        state.error = null;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Edit Profile
      .addCase(editProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(editProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        state.success = true;
        state.error = null;
      })
      .addCase(editProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.success = false;
      });
  },
});

export const { reset } = profileSlice.actions;
export default profileSlice.reducer;
