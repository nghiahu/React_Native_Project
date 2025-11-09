import { getOtherProfile, getProfile, updateProfile } from "@/apis/profile.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useProfile = () => {
  const profileQuery = useQuery({
    queryKey: ["users/profile"],
    queryFn: getProfile
  });

  return { profileQuery };
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

    const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users/profile"] });
    }
    });
  return mutation;
};

export const useOtherProfile = (userId: number) => {
  return useQuery({
    queryKey: ["user/otherProfile", userId],
    queryFn:() => getOtherProfile(userId)
  })
}