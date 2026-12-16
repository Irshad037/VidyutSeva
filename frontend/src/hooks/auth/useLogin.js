 
import { useMutation, useQueryClient } from "@tanstack/react-query"; 
import { loginUser } from "../../api/authApi";

export const useLogin = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: loginUser,

        onSuccess: (data) => {
            console.log("Login successful:", data);
             queryClient.setQueryData(["authUser"], data);
        },

        onError: (error) => {
            console.error(
                "Login failed:",
                error.response?.data?.error || error.message
            );
        },
    });
};
