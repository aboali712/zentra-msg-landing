import { APIClient } from "../../../helpers/api_helper";
import toast from "react-hot-toast";

import {
  apiError,
  verifySuccess,
  setLoading,
  resetVerifyFlag,
} from "./reducer";

// Initialize API Client
const api = new APIClient();

export const verifyOTP = (data, history) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await api.create("/auth/verify-otp", {
      email: data.email,
      otp: parseInt(data.otp, 10),
    });

    if (response.token) {
      const userData = {
        ...response,
        token: response.token,
      };

      dispatch(verifySuccess(userData));

      // Store auth data
      sessionStorage.setItem("authUser", JSON.stringify(userData));
      sessionStorage.removeItem("verificationEmail");

      toast.success(response.msg || "Your account has been verified");

      // Navigate to dashboard
      history("/dashboard");
    } else {
      dispatch(apiError(response.msg || "Verification failed"));
    }
  } catch (error) {
    const errorMessage =
      error?.response?.data?.msg || error?.msg || "Verification failed";
    dispatch(apiError(errorMessage));
  } finally {
    dispatch(setLoading(false));
  }
};

export const resetPassword = (data, history) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await api.create("/auth/reset-password", {
      email: data.email,
      otp: parseInt(data.otp, 10),
      newPassword: data.newPassword,
    });

    if (response.success) {
      toast.success(response.msg);
      sessionStorage.removeItem("verificationEmail");
      history("/login");
    } else {
      dispatch(apiError(response.msg || "Password reset failed"));
    }
  } catch (error) {
    const errorMessage =
      error?.response?.data?.msg || error?.msg || "Password reset failed";
    dispatch(apiError(errorMessage));
  } finally {
    dispatch(setLoading(false));
  }
};

export const resendOTP = (email) => async (dispatch) => {
  try {
    const response = await api.create("/auth/resend-otp", {
      email: email,
    });

    toast.success(response.msg);
    return true;
  } catch (error) {
    const errorMessage =
      error?.response?.data?.msg ||
      error?.msg ||
      "Failed to resend verification code";
    toast.error(errorMessage);
    return false;
  }
};

export const resetVerifyFlags = () => async (dispatch) => {
  try {
    dispatch(resetVerifyFlag());
  } catch (error) {
    dispatch(apiError(error));
  }
};
