import axios from "axios";
import { api } from "../config";

// default
axios.defaults.baseURL = api.API_URL;
// content type
axios.defaults.headers.post["Content-Type"] = "application/json";
// x-api-key header
axios.defaults.headers.common["x-api-key"] = api.API_SECRET_KEY;

// intercepting to capture errors
axios.interceptors.request.use(
  function (config) {
    // Get current language from localStorage before each request
    const currentLang = localStorage.getItem("I18N_LANGUAGE") || "en";
    config.headers["lang"] = currentLang;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  function (response) {
    return response.data ? response.data : response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    if (error.response && error.response.data) {
      // Preserve the status code in the error response
      return Promise.reject({
        ...error.response.data,
        status: error.response.status,
      });
    }

    let message;
    switch (error.response ? error.response.status : null) {
      case 500:
        message = "Internal Server Error";
        break;
      case 401:
        message = "Invalid credentials";
        break;
      case 404:
        message = "Sorry! the data you are looking for could not be found";
        break;
      case 403:
        message = "Access forbidden. Please check your API key.";
        break;
      case 410:
        message = "User not verified";
        break;
      default:
        message = error.message || "An unexpected error occurred";
    }
    return Promise.reject({
      success: false,
      msg: message,
      status: error.response?.status,
    });
  }
);

// content type
const token = JSON.parse(sessionStorage.getItem("authUser"))
  ? JSON.parse(sessionStorage.getItem("authUser")).token
  : null;
if (token) axios.defaults.headers.common["Authorization"] = "Bearer " + token;

/**
 * Sets the default authorization
 * @param {*} token
 */
const setAuthorization = (token) => {
  axios.defaults.headers.common["Authorization"] = "Bearer " + token;
};

/**
 * Sets the language header for all requests
 * @param {string} lang
 */
const setLanguage = (lang) => {
  localStorage.setItem("I18N_LANGUAGE", lang);
};

class APIClient {
  /**
   * Fetches data from given url
   */
  get = (url, params) => {
    let response;

    let paramKeys = [];

    if (params) {
      Object.keys(params).map((key) => {
        paramKeys.push(key + "=" + params[key]);
        return paramKeys;
      });

      const queryString =
        paramKeys && paramKeys.length ? paramKeys.join("&") : "";
      response = axios.get(`${url}?${queryString}`, params);
    } else {
      response = axios.get(`${url}`, params);
    }

    return response;
  };
  /**
   * post given data to url
   */
  create = (url, data, options = {}) => {
    return axios.post(url, data, options);
  };
  /**
   * Updates data
   */
  update = (url, data) => {
    return axios.patch(url, data);
  };

  put = (url, data) => {
    return axios.put(url, data);
  };
  /**
   * Delete
   */
  delete = (url, config) => {
    return axios.delete(url, { ...config });
  };

  /**
   * Updates data with multipart/form-data
   */
  updateFormData = (url, formData) => {
    return axios.patch(url, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  };
}

const getLoggedinUser = () => {
  const user = sessionStorage.getItem("authUser");
  if (!user) {
    return null;
  } else {
    return JSON.parse(user);
  }
};

export { APIClient, setAuthorization, getLoggedinUser, setLanguage };
