//Include Both Helper File with needed methods

import { APIClient, setAuthorization } from "../../../helpers/api_helper";
import { createAsyncThunk } from "@reduxjs/toolkit";

const api = new APIClient();

export const fetchUserProfile = createAsyncThunk(
  "profile/fetchUserProfile",
  async () => {
    try {
      const response = await api.get("/auth/profile");

      // Update session storage with user data
      const authUser = JSON.parse(sessionStorage.getItem("authUser") || "{}");
      authUser.name = response.data.name;
      authUser.email = response.data.email;
      authUser.phone = response.data.phone;
      authUser.image = response.data.image;
      authUser.is_active = response.data.is_active;
      sessionStorage.setItem("authUser", JSON.stringify(authUser));

      return response;
    } catch (error) {
      throw error;
    }
  }
);

export const editProfile = createAsyncThunk(
  "profile/editProfile",
  async (data) => {
    try {
      const formData = new FormData();

      // Append text fields
      if (data.name) formData.append("name", data.name);
      if (data.phone) formData.append("phone", data.phone);
      if (data.password && data.password.trim() !== "")
        formData.append("password", data.password);

      // Append image if it's a File object
      if (data.image instanceof File) {
        formData.append("image", data.image);
      }

      const response = await api.updateFormData(
        "/auth/update-profile",
        formData
      );

      // Update session storage with new token and user data if token is present
      if (response.data?.token) {
        const authUser = JSON.parse(sessionStorage.getItem("authUser") || "{}");
        // Update token and user data
        authUser.token = response.data.token;
        authUser.name = response.data.name;
        authUser.email = response.data.email;
        authUser.phone = response.data.phone;
        authUser.image = response.data.image;

        // Save updated user data to session storage
        sessionStorage.setItem("authUser", JSON.stringify(authUser));

        // Update authorization header with new token
        setAuthorization(response.data.token);
      }

      return response;
    } catch (error) {
      throw error;
    }
  }
);
