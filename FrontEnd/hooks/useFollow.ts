import {
  acceptFollow, checkFollow, countFollower, countFollowerByUser, countFollowing, countFollowingByUser, deleteFollow, followUser, getFollowers, getFollowings, getPendingFollows, rejectFollow
} from "@/apis/follow.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCheckFollow = (userId: number) => {
  return useQuery({
    queryKey: ["follow/check", userId],
    queryFn: () => checkFollow(userId),
    enabled: !!userId,
  });
};

export const useFollowUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: followUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["follow/followings"] });
      queryClient.invalidateQueries({ queryKey: ["follow/check"] });
      queryClient.invalidateQueries({ queryKey: ["follow/countFollower"] });
      queryClient.invalidateQueries({ queryKey: ["follow/countFollowing"] });
    }
  });
};

export const useUnfollowUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFollow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["follow/followings"] });
      queryClient.invalidateQueries({ queryKey: ["follow/check"] });
      queryClient.invalidateQueries({ queryKey: ["follow/countFollower"] });
      queryClient.invalidateQueries({ queryKey: ["follow/countFollowing"] });
    }
  });
};

export const useFollowers = () => {
  return useQuery({
    queryKey: ["follow/followers"],
    queryFn: getFollowers
  });
};

export const useFollowings = () => {
  return useQuery({
    queryKey: ["follow/followings"],
    queryFn: getFollowings
  });
};


export const usePendingFollows = () => {
  return useQuery({
    queryKey: ["follow/pending"],
    queryFn: getPendingFollows
  });
};

export const useAcceptFollow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: acceptFollow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["follow/pending"] });
      queryClient.invalidateQueries({ queryKey: ["follow/followers"] });
    }
  });
};


export const useRejectFollow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: rejectFollow,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["follow/pending"] });
    }
  });
};

export const useCountFollower = () => {
  return useQuery({
    queryKey: ["follow/countFollower"],
    queryFn: countFollower
  });
};

export const useCountFollowing = () => {
  return useQuery({
    queryKey: ["follow/countFollowing"],
    queryFn: countFollowing
  });
};

export const useCountFollowerByUser = (userId: number) => {
  return useQuery({
    queryKey: ["follow/countFollower", userId],
    queryFn: () => countFollowerByUser(userId),
    enabled: !!userId,
  });
};

export const useCountFollowingByUser = (userId: number) => {
  return useQuery({
    queryKey: ["follow/countFollowing", userId],
    queryFn: () => countFollowingByUser(userId),
    enabled: !!userId,
  });
};
