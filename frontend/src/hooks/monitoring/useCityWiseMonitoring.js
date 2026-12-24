
import { useQuery } from "@tanstack/react-query"; 
import { getCityWiseMonitoring } from "../../api/admin/monitoring";

export const useCityWiseMonitoring = () => {
    return useQuery({
        queryKey: ["admin", "monitoring", "city-wise"],
        queryFn: getCityWiseMonitoring,
        staleTime: 1000 * 60 * 2,
    });
};
