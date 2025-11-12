import axiosInstance from "@/utils/axiosInstance";

export const toggleLike = async (postId: number) => {
  const res = await axiosInstance.post(`/likes/post/${postId}`);
  return res.data;
};

export const checkLiked = async (postId: number) => {
  const res = await axiosInstance.get(`/likes/post/${postId}/check`);
  return res.data;
};

export const getLikeCount = async (postId: number) => {
  const res = await axiosInstance.get(`/likes/post/${postId}/count`);
  return res.data;
};
