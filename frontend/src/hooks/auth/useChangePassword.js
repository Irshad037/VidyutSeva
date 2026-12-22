import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import { changePassword } from "../../api/authApi";

export const useChangePassword = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: changePassword,

        onSuccess: (response) => {
            toast.success(response.message || "Password changed successfully");

            queryClient.invalidateQueries({
                queryKey: ["auth"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to change password"
            );
        },
    });
};