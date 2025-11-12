import { checkLiked, getLikeCount, toggleLike } from "@/apis/like.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useToggleLike = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: number) => toggleLike(postId),
    onSuccess: (_, postId) => {
      queryClient.invalidateQueries({ queryKey: ["likes", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};

export const useCheckLiked = (postId: number) => {
  return useQuery({
    queryKey: ["likes", postId, "check"],
    queryFn: () => checkLiked(postId),
    enabled: !!postId,
  });
};

export const useLikeCount = (postId: number) => {
  return useQuery({
    queryKey: ["likes", postId, "count"],
    queryFn: () => getLikeCount(postId),
    enabled: !!postId,
  });
};
