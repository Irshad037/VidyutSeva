import { useQuery } from "@tanstack/react-query"; 
import { getAllTeams } from "../../api/admin/team";

export const useTeams = () => {
    return useQuery({
        queryKey: ["admin", "teams"],
        queryFn: getAllTeams,
    });
};