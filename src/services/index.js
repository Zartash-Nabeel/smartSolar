import axios from "axios";
import { store } from "../redux/store";
import { showToast, toastTypes } from "../config/ToastConfig";

/**
 * Main API utility to send requests using axios
 */
const ClientApi = async (
  endpoint,
  { method = "get", body, ...customConfig } = {}
) => {
  const token = store?.getState()?.auth?.token;


  const headers = {
    "Content-Type": "application/json",
    Accept: "*/*",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...customConfig.headers,
  };

  const config = {
    url: endpoint,
    method,
    timeout: 80000,
    headers,
    ...customConfig,
  };

  if (body) {
    config.data = JSON.stringify(body);
  }

  try {
    const response = await axios(config);

    return {
      success: true,
      status: response.status,
      data: response.data,
      headers: response.headers,
      url: response.config.url,
    };
  } catch (error) {
  if (error.response) {
    const message =
      error.response.data?.message ||
      error.response.data?.error ||
      "Server error";

    console.error(`Client API Error [${endpoint}]`);
    console.error("Status:", error.response.status);
    console.error("Error Data:", error.response.data);
    showToast(message, "Error", toastTypes.error);

    return {
      success: false,
      status: error.response.status,
      data: error.response.data,
    };
    } else if (error.request) {
      // No response was received
      console.error("No response received:", error.request);
      showToast("No response from server", "Error", toastTypes.error);
      return {
        success: false,
        status: null,
        data: {},
      };
    } else {
      // Other error
      console.error("Axios error:", error.message);
      showToast("Unexpected error occurred", "Error", toastTypes.error);
      return {
        success: false,
        status: null,
        data: {},
      };
    }
  }
};

// Helper methods
const getApi = (endpoint, customConfig = {}) =>
  ClientApi(endpoint, { ...customConfig, method: "get" });

const postApi = (endpoint, body, customConfig = {}) =>
  ClientApi(endpoint, { ...customConfig, method: "post", body });

const putApi = (endpoint, body, customConfig = {}) =>
  ClientApi(endpoint, { ...customConfig, method: "put", body });

const patchApi = (endpoint, body, customConfig = {}) =>
  ClientApi(endpoint, { ...customConfig, method: "patch", body });

const deleteApi = (endpoint, body, customConfig = {}) =>
  ClientApi(endpoint, { ...customConfig, method: "delete", body });

// Optional: Axios interceptors for logging or global behavior
axios.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export { ClientApi, getApi, postApi, putApi, patchApi, deleteApi };
