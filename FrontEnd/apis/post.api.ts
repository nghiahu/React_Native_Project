import axiosInstance from "@/utils/axiosInstance";

// Create Post
export const createPost = async (data: any) => {
  const res = await axiosInstance.post("/posts", data);
  return res.data;
};

// Get all posts
export const getAllPosts = async () => {
  const res = await axiosInstance.get("/posts");
  return res.data;
};

// Get post by postId
export const getPostById = async (postId: number) => {
  const res = await axiosInstance.get(`/posts/${postId}`);
  return res.data;
};

// Get posts by userId
export const getPostsByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/posts/user/${userId}`);
  return res.data;
};

// Update post
export const updatePost = async (postId: number, data: any) => {
  const res = await axiosInstance.put(`/posts/${postId}`, data);
  return res.data;
};

// Delete post
export const deletePost = async (postId: number) => {
  const res = await axiosInstance.delete(`/posts/${postId}`);
  return res.data;
};

// Count posts by user
export const countPostByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/posts/count/${userId}`);
  return res.data;
};
