import { loginInterface, RegisterRequest } from "@/type";
import axiosInstance from "../utils/axiosInstance";


export const register = async (registerInfo: RegisterRequest) => {
  const response = await axiosInstance.post("/auth/register", registerInfo);
  return response.data;
};

export const login = async (loginInfo: loginInterface) => {
    const response = await axiosInstance.post("/auth/login", loginInfo);
    return response.data;
}