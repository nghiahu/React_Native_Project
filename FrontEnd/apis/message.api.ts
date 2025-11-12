import axiosInstance from "@/utils/axiosInstance";

export const sendMessage = async (data: {
  receiverId: number;
  content?: string;
  mediaUrl?: string;
  mediaType?: string;
  replyToId?: number;
}) => {
  const res = await axiosInstance.post("/messages", data);
  return res.data;
};

export const getConversation = async (userId: number) => {
  const res = await axiosInstance.get(`/messages/conversation/${userId}`);
  return res.data;
};

export const getConversations = async () => {
  const res = await axiosInstance.get("/messages/conversations");
  return res.data;
};

export const addMessageReaction = async (data: { messageId: number; emoji: string }) => {
  const res = await axiosInstance.post("/messages/reaction", data);
  return res.data;
};

export const removeMessageReaction = async (messageId: number) => {
  const res = await axiosInstance.delete(`/messages/reaction/${messageId}`);
  return res.data;
};

export const markMessageAsRead = async (messageId: number) => {
  const res = await axiosInstance.put(`/messages/read/${messageId}`);
  return res.data;
};

export const getUnreadMessageCount = async () => {
  const res = await axiosInstance.get("/messages/unread-count");
  return res.data;
};

