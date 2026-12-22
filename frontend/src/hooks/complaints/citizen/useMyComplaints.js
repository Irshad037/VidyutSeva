import { useQuery } from "@tanstack/react-query"; 
import { getMyComplaints } from "../../../api/citizen/complaint";

export const useMyComplaints = () => {
    return useQuery({
        queryKey: ["my-complaints"],
        queryFn: getMyComplaints,
        staleTime: 1000 * 60 * 2,
        retry: 1,
    });
};