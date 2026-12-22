import { useQuery } from "@tanstack/react-query"; 
import { getNearbyComplaints } from "../../../api/citizen/complaint";

export const useNearbyComplaints = (params) => {
  return useQuery({
    queryKey: ["nearby-complaints", params],
    queryFn: () => getNearbyComplaints(params),
    enabled:
      Number.isFinite(params.latitude) &&
      Number.isFinite(params.longitude),
    staleTime: 1000 * 60,
    retry: 1,
  });
};