import { AxiosError, AxiosRequestConfig } from "axios";

import { Api } from "@/generated-base-api/Api";
import { authApi } from "../shared/auth";
import { message } from "antd";
import { tokenUtils } from "@/utils";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export const baseAPI = new Api({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    ["X-Timezone"]: timezone,
  },
});

let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;
baseAPI.instance.interceptors.request.use((config) => {
  const token = tokenUtils.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
baseAPI.instance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as CustomAxiosRequestConfig;
    if (!originalRequest) return Promise.reject(error);

    if (error.response?.status === 429) {
      message.destroy();
      message.warning("Too many requests. Please try again later.");
      return Promise.reject(error);
    }

    if (
      // originalRequest.method === "POST" &&
      originalRequest.url?.includes("/auth/")
    )
      return Promise.reject(error);
    if (error.response?.status !== 401 || originalRequest._retry)
      return Promise.reject(error);

    originalRequest._retry = true;

    if (!isRefreshing) {
      isRefreshing = true;
      refreshPromise = authApi.refreshToken();
    }

    let access_token: string | null = null;
    try {
      access_token = await refreshPromise;
    } catch (err) {
      access_token = null;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }

    if (!access_token) {
      tokenUtils.logout();
      return Promise.reject(error);
    }

    tokenUtils.login(access_token);
    baseAPI.instance.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${access_token}`;

    return baseAPI.instance(originalRequest);
  }
);
