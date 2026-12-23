import { useQuery } from "@tanstack/react-query"; 
import { getAllStaff } from "../../api/admin/staff";

export const useStaff = () => {
    return useQuery({
        queryKey: ["admin", "staff"],
        queryFn: getAllStaff,
    });
};