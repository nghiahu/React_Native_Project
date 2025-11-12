import { loginInterface, RegisterRequest } from "@/type";
import axios from "axios";
import axiosInstance from "../utils/axiosInstance";


export const register = async (registerInfo: RegisterRequest) => {
  const response = await axiosInstance.post("/auth/register", registerInfo);
  return response.data;
};

export const login = async (loginInfo: loginInterface) => {
    const response = await axiosInstance.post("/auth/login", loginInfo);
    return response.data;
}

export const refreshToken = async (refreshToken: string) => {
    const response = await axios.post(
        "http://192.168.1.15:8080/api/v1/auth/refresh-token",
        { refreshToken },
        {
            headers: {
                "Content-Type": "application/json",
            },
        }
    );
    return response.data;
}

export const checkEmail = async (isUpdate: boolean, email: string) => {
    const response = await axiosInstance.get("/auth/check/email", {
        params: { isUpdate, email }
    });
    return response.data;
}


export const checkUsername = async (isUpdate: boolean, username: string) => {
    const response = await axiosInstance.get("/auth/check/username", {
        params: { isUpdate, username }
    });
    return response.data;
}

export const checkPhone = async (isUpdate: boolean, phone: string) => {
    const response = await axiosInstance.get("/auth/check/phone", {
        params: { isUpdate, phone }
    });
    return response.data; 
}