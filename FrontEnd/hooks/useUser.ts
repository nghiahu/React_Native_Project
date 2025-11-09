import { findUserByName } from "@/apis/user.api";
import { useQuery } from "@tanstack/react-query";

export const useSearchUserByName = (keyword: string) => {
  return useQuery({
    queryKey: ["search-user", keyword],
    queryFn: () => findUserByName(keyword),
    enabled: keyword.length > 0, 
  });
};
