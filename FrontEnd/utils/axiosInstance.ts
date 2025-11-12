import axios from "axios";
import { refreshToken } from "../apis/auth.api";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "./authStorage";

let isRefreshing = false;
let failedQueue: {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const axiosInstance = axios.create({
  baseURL: "http://192.168.1.15:8080/api/v1",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await getAccessToken();
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      return Promise.reject(error);
    }

    if (error.response.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {

        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return axiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshTokenValue = await getRefreshToken();
        if (!refreshTokenValue) {
          throw new Error("No refresh token");
        }

        const response = await refreshToken(refreshTokenValue);
        const { accessToken, refreshToken: newRefreshToken } = response;

        await saveTokens({
          accessToken,
          refreshToken: newRefreshToken,
        });

        originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;
        
        processQueue(null, accessToken);
        isRefreshing = false;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        
        await clearTokens();
        // Alert.alert(
        //   "Thông báo",
        //   "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
        //   [
        //     {
        //       text: "OK",
        //       onPress: () => {
        //         router.replace("/login");
        //       },
        //     },
        //   ]
        // );
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
