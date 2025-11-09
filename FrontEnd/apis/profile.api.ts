import axiosInstance from "../utils/axiosInstance";

export const getProfile = async () => {
    const response = await axiosInstance.get("users/profile");
    return response.data;
};

export const updateProfile = async (payload: any) => {
  const res = await axiosInstance.put("users/profile", payload);
  return res.data;
};

export const getOtherProfile = async (userId:number) => {
  const response = await axiosInstance.get("users/otherProfile", {params : {userId}});
  return response.data;
}