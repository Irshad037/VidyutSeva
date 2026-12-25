import { useQuery } from "@tanstack/react-query"; 
import { getMyTeam } from "../../api/technician/team";

export const useMyTeam = () => {
  return useQuery({
    queryKey: ["staff", "my-team"],
    queryFn: getMyTeam,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};