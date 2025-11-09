import axiosInstance from "@/utils/axiosInstance";

export const findUserByName = async (keyword: string) => {
  const res = await axiosInstance.get(`users/searchUser`, {
    params: { keyword },
  });
  return res.data; 
};