import axiosInstance from "@/utils/axiosInstance";

export const getNotifications = async () => {
  const res = await axiosInstance.get("/notifications");
  return res.data;
};

export const getUnreadNotifications = async () => {
  const res = await axiosInstance.get("/notifications/unread");
  return res.data;
};

export const markNotificationAsRead = async (notificationId: number) => {
  const res = await axiosInstance.put(`/notifications/${notificationId}/read`);
  return res.data;
};

export const markAllNotificationsAsRead = async () => {
  const res = await axiosInstance.put("/notifications/read-all");
  return res.data;
};

export const getUnreadNotificationCount = async () => {
  const res = await axiosInstance.get("/notifications/unread-count");
  return res.data;
};

