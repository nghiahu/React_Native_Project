import axiosInstance from "@/utils/axiosInstance";

export const followUser = async (followingId: number) => {
  const res = await axiosInstance.post(`/follow/${followingId}`);
  return res.data;
};

export const acceptFollow = async (followId: number) => {
  const res = await axiosInstance.post(`/follow/accept/${followId}`);
  return res.data;
};

export const rejectFollow = async (followId: number) => {
  const res = await axiosInstance.post(`/follow/reject/${followId}`);
  return res.data;
};

export const getFollowers = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/followers`, {
    params: { followId },
  });
  return res.data;
};

export const getFollowings = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/followings`, {
    params: { followId },
  });
  return res.data;
};

export const getPendingFollows = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/pending`, {
    params: { followId },
  });
  return res.data;
};


export const checkFollow = async (followingId: number) => {
  const res = await axiosInstance.get(`/follow/chekFollow`, {
    params: { followingId }
  });
  return res.data;
};


export const deleteFollow = async (followId: number) => {
  const res = await axiosInstance.delete(`/follow/delete/${followId}`);
  return res.data;
};

export const countFollower = async () => {
  const res = await axiosInstance.get(`/follow/countFollower`);
  return res.data;
};

export const countFollowing = async () => {
  const res = await axiosInstance.get(`/follow/countFollowing`);
  return res.data;
};

export const countFollowerByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/follow/countFollower/${userId}`);
  return res.data;
};

export const countFollowingByUser = async (userId: number) => {
  const res = await axiosInstance.get(`/follow/countFollowing/${userId}`);
  return res.data;
};

export const searchUserByEmail = async (email: string) => {
  const res = await axiosInstance.get(`/follow/searchByEmail`, {
    params: { email }
  });
  return res.data;
};

export const blockUser = async (userId: number) => {
  const res = await axiosInstance.post(`/follow/block/${userId}`);
  return res.data;
};

export const unblockUser = async (userId: number) => {
  const res = await axiosInstance.delete(`/follow/block/${userId}`);
  return res.data;
};

export const checkBlocked = async (userId: number) => {
  const res = await axiosInstance.get(`/follow/block/${userId}/check`);
  return res.data;
};

export const getFollow = async (userId: number) => {
  const res = await axiosInstance.get(`/follow/findFollow/${userId}`);
  return res.data;
}