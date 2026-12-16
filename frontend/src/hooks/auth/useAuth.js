import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../api/authApi";

export const useAuth = () => {
    return useQuery({
        queryKey: ["authUser"],
        queryFn: getCurrentUser,
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
};