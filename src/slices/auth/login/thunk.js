//Include Both Helper File with needed methods
import { getFirebaseBackend } from "../../../helpers/firebase_helper";
import { APIClient, setAuthorization } from "../../../helpers/api_helper";
import toast from "react-hot-toast";

import {
  loginSuccess,
  logoutUserSuccess,
  apiError,
  reset_login_flag,
} from "./reducer";

// Initialize API Client
const api = new APIClient();

export const loginUser = (user, history) => async (dispatch) => {
  try {
    const response = await api.create("/auth/login", {
      email: user.email,
      password: user.password,
    });

    console.log("login", response);

    if (response.success) {
      const userData = response.data.user;

      // Store auth data
      sessionStorage.setItem("authUser", JSON.stringify(userData));

      // Set token for future requests
      setAuthorization(userData.token);

      dispatch(loginSuccess(userData));

      // Show success message
      toast.success(response.msg);

      // Navigate to dashboard
      history("/dashboard");
    } else {
      dispatch(apiError(response.msg || "Login failed. Please try again."));
    }
  } catch (error) {
    console.error("Login error:", error);
    
    // Check if it's an unverified user error (either by status code or message)
    if (error?.status === 410 || 
        (error?.msg && error.msg.toLowerCase().includes("not verified"))) {
      // Store email for verification
      sessionStorage.setItem("verificationEmail", user.email);
      // Navigate to verification page
      history("/verify");
      return;
    }

    const errorMessage =
      error?.msg ||
      "Login failed. Please try again.";
    dispatch(apiError(errorMessage));
    toast.error(errorMessage);
  }
};

export const logoutUser = () => async (dispatch) => {
  try {
    sessionStorage.removeItem("authUser");
    setAuthorization(null);
    dispatch(logoutUserSuccess(true));
  } catch (error) {
    dispatch(apiError(error));
  }
};

export const socialLogin = (type, history) => async (dispatch) => {
  try {
    let response;

    if (process.env.REACT_APP_DEFAULTAUTH === "firebase") {
      const fireBaseBackend = getFirebaseBackend();
      response = fireBaseBackend.socialLoginUser(type);
    }
    //  else {
    //   response = postSocialLogin(data);
    // }

    const socialdata = await response;
    if (socialdata) {
      sessionStorage.setItem("authUser", JSON.stringify(response));
      dispatch(loginSuccess(response));
      history("/dashboard");
    }
  } catch (error) {
    dispatch(apiError(error));
  }
};

export const resetLoginFlag = () => async (dispatch) => {
  try {
    const response = dispatch(reset_login_flag());
    return response;
  } catch (error) {
    dispatch(apiError(error));
  }
};
