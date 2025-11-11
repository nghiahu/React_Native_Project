import axiosInstance from "@/utils/axiosInstance";

// Follow người khác
export const followUser = async (followingId: number) => {
  const res = await axiosInstance.post(`/follow/${followingId}`);
  return res.data;
};

// Chấp nhận yêu cầu follow
export const acceptFollow = async (followId: number) => {
  const res = await axiosInstance.post(`/follow/accept/${followId}`);
  return res.data;
};

// Từ chối yêu cầu follow
export const rejectFollow = async (followId: number) => {
  const res = await axiosInstance.post(`/follow/reject/${followId}`);
  return res.data;
};

// Lấy danh sách followers
export const getFollowers = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/followers`, {
    params: { followId },
  });
  return res.data;
};

// Lấy danh sách followings
export const getFollowings = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/followings`, {
    params: { followId },
  });
  return res.data;
};

// Lấy danh sách follow pending
export const getPendingFollows = async (followId: number) => {
  const res = await axiosInstance.get(`/follow/pending`, {
    params: { followId },
  });
  return res.data;
};


// Check đã follow chưa
export const checkFollow = async (followingId: number) => {
  const res = await axiosInstance.get(`/follow/chekFollow`, {
    params: { followingId }
  });
  return res.data;
};

// Hủy follow
export const deleteFollow = async (followId: number) => {
  const res = await axiosInstance.delete(`/follow/delete/${followId}`);
  return res.data;
};

// Đếm số follower
export const countFollower = async () => {
  const res = await axiosInstance.get(`/follow/countFollower`);
  return res.data;
};

// Đếm số following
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
