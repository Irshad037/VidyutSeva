
import { useQuery } from "@tanstack/react-query";  
import { getComplaintById } from "../../../api/citizen/complaint";

export const useComplaintDetails = (complaintId) => {
    return useQuery({
        queryKey: ["complaint-details", complaintId],
        queryFn: () => getComplaintById(complaintId),
        enabled: Boolean(complaintId),
        staleTime: 1000 * 60 * 2,
        retry: 1,
    });
};
