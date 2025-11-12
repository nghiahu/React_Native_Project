import axiosInstance from "@/utils/axiosInstance";

export const createPost = async (data: any) => {
  const res = await axiosInstance.post("/posts", data);
  return res.data;
};

export const getAllPosts = async () => {
  const res = await axiosInstance.get("/posts");
  return res.data;
};

export const getPostById = async (postId: number) => {
  const res = await axiosInstance.get(`/posts/${postId}`);
  return res.data;
};

export const getPostsByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/posts/user/${userId}`);
  return res.data;
};

export const updatePost = async (postId: number, data: any) => {
  const res = await axiosInstance.put(`/posts/${postId}`, data);
  return res.data;
};

export const deletePost = async (postId: number) => {
  const res = await axiosInstance.delete(`/posts/${postId}`);
  return res.data;
};

export const countPostByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/posts/count/${userId}`);
  return res.data;
};

export const getPostsFromFriends = async () => {
  const res = await axiosInstance.get("/posts/friends");
  return res.data;
};

export const updatePostType = async (postId: number, type: string) => {
  const res = await axiosInstance.put(`/posts/${postId}/type`, null, {
    params: { type },
  });
  return res.data;
};