import axiosInstance from "@/utils/axiosInstance";

export const createComment = async (data: { postId: number; content: string; parentId?: number }) => {
  const res = await axiosInstance.post("/comments", data);
  return res.data;
};

export const getCommentsByPost = async (postId: number) => {
  const res = await axiosInstance.get(`/comments/post/${postId}`);
  return res.data;
};

export const deleteComment = async (commentId: number) => {
  const res = await axiosInstance.delete(`/comments/${commentId}`);
  return res.data;
};

