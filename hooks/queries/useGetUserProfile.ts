import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "@/api/auth";
import { queryKeys } from "@/constants";

function useGetUserProfile(id: number) {
  return useQuery({
    queryFn: () => getUserProfile(id),
    queryKey: [queryKeys.AUTH, queryKeys.GET_USER_PROFILE, id],
  });
}

export default useGetUserProfile;
