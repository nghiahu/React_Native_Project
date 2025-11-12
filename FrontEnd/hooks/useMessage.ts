import {
  addMessageReaction, getConversation, getConversations, getUnreadMessageCount, markMessageAsRead, removeMessageReaction, sendMessage,
} from "@/apis/message.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useConversations = () => {
  return useQuery({
    queryKey: ["messages", "conversations"],
    queryFn: getConversations,
  });
};

export const useConversation = (userId: number) => {
  return useQuery({
    queryKey: ["messages", "conversation", userId],
    queryFn: () => getConversation(userId),
    enabled: !!userId,
  });
};

export const useSendMessage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      receiverId: number;
      content?: string;
      mediaUrl?: string;
      mediaType?: string;
      replyToId?: number;
    }) => sendMessage(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["messages", "conversation", variables.receiverId] });
      queryClient.invalidateQueries({ queryKey: ["messages", "conversations"] });
    },
  });
};

export const useAddMessageReaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { messageId: number; emoji: string }) => addMessageReaction(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
};

export const useRemoveMessageReaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (messageId: number) => removeMessageReaction(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
};

export const useMarkMessageAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (messageId: number) => markMessageAsRead(messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
};

export const useUnreadMessageCount = () => {
  return useQuery({
    queryKey: ["messages", "unread-count"],
    queryFn: getUnreadMessageCount,
  });
};
