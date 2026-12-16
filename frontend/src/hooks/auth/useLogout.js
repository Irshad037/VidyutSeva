 


import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/authApi";

export const useLogout = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: logoutUser,

        onSuccess: () => {
            queryClient.clear();
            navigate("/login", { replace: true });
        },

        onError: (error) => {
            console.error(
                "Logout failed:",
                error.response?.data?.error || error.message
            );
        },
    });
};
