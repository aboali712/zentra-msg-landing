import toast from "react-hot-toast";
import { APIClient } from "../../../helpers/api_helper";

// action
import {
  apiError,
  registerSuccess,
  setLoading,
  resetRegisterFlag,
} from "./reducer";

// Initialize API Client
const api = new APIClient();

export const registerUser = (user, history) => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await api.create("/auth/register", {
      name: user.username,
      phone: user.phone,
      email: user.email,
      password: user.password,
    });

    if (response.success) {
      // Since we don't need user data at this point (it's a verification flow)
      dispatch(registerSuccess({}));

      // Store email for verification page
      sessionStorage.setItem("verificationEmail", user.email);

      toast.success(response.msg);

      // Navigate to verify page
      history("/verify");
    } else {
      dispatch(
        apiError(response.msg || "Registration failed. Please try again.")
      );
    }
  } catch (error) {
    const errorMessage =
      error?.response?.data?.msg ||
      error?.msg ||
      "Registration failed. Please try again.";
    dispatch(apiError(errorMessage));
  } finally {
    dispatch(setLoading(false));
  }
};

export const resetRegisterFlags = () => async (dispatch) => {
  try {
    dispatch(resetRegisterFlag());
  } catch (error) {
    dispatch(apiError(error));
  }
};
