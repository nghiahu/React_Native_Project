import { countPostByUser, createPost, deletePost, getAllPosts, getPostById, getPostsByUser, getPostsFromFriends, updatePost, updatePostType } from "@/apis/post.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => createPost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, data }: { postId: number; data: any }) =>
      updatePost(postId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: number) => deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });
};

export const useAllPosts = () =>
  useQuery({
    queryKey: ["posts"],
    queryFn: getAllPosts,
  });

  export const usePostById = (postId: number) =>
  useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostById(postId),
    enabled: !!postId,
  });

  export const useCountPostByUser = (userId: number) =>
  useQuery({
    queryKey: ["post-count", userId],
    queryFn: () => countPostByUser(userId),
    enabled: !!userId,
  });

  export const usePostsByUser = (userId: number) =>
  useQuery({
    queryKey: ["posts", "user", userId],
    queryFn: () => getPostsByUser(userId),
    enabled: !!userId,
  });

export const usePostsFromFriends = () =>
  useQuery({
    queryKey: ["posts", "friends"],
    queryFn: () => getPostsFromFriends(),
  });

export const useUpdatePostType = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, type }: { postId: number; type: string }) =>
      updatePostType(postId, type),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["post", variables.postId] });
    },
  });
};