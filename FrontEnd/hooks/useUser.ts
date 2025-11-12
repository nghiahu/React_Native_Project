import { findUserByName } from "@/apis/user.api";
import { searchUserByEmail } from "@/apis/follow.api";
import { useQuery } from "@tanstack/react-query";

export const useSearchUserByName = (keyword: string) => {
  return useQuery({
    queryKey: ["search-user", keyword],
    queryFn: () => findUserByName(keyword),
    enabled: keyword.length > 0, 
  });
};

export const useSearchUserByEmail = (email: string) => {
  return useQuery({
    queryKey: ["search-user-email", email],
    queryFn: () => searchUserByEmail(email),
    enabled: email.length > 0 && email.includes('@'),
  });
};
