import axios from "axios";
import { Alert } from "react-native";
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from "./authStorage";

const axiosInstance = axios.create({
  baseURL: "http://192.168.1.231:8080/api/v1",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue:any = [];

function processQueue(error:any, token = null) {
  failedQueue.forEach((prom:any) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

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
      originalRequest._retry = true;

      const refreshToken = await getRefreshToken();
      if (!refreshToken) {
        await clearTokens();
        Alert.alert("Thông báo", "Hết phiên đăng nhập. Vui lòng đăng nhập lại!");
        return Promise.reject(error);
      }

        if (isRefreshing) {
          return new Promise(function (resolve, reject) {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers["Authorization"] = "Bearer " + token;
              delete originalRequest.baseURL; 
              return axiosInstance(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }


        isRefreshing = true;

        try {
          const res = await axios.post(
            "http://192.168.1.4:8080/api/v1/auth/refresh-token",
            { refreshToken }
          );

          const newAccessToken = res.data.accessToken;
          const newRefreshToken = res.data.refreshToken;

          await saveTokens({
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
          });

          axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;

          processQueue(null, newAccessToken);
          isRefreshing = false;

          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          delete originalRequest.baseURL;
          return axiosInstance(originalRequest);

        } catch (refreshError) {
          processQueue(refreshError, null);
          isRefreshing = false;
          await clearTokens();
          Alert.alert("Thông báo", "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
          return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
