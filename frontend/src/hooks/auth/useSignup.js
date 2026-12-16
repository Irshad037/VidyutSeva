
import { useMutation } from "@tanstack/react-query"; 
import { signupUser } from "../../api/authApi";

export const useSignup = () => {
    return useMutation({
        mutationFn: signupUser,

        onSuccess: (data) => {
            console.log("Signup successful:", data);
        },

        onError: (error) => {
            console.error(
                "Signup failed:",
                error.response?.data?.error || error.message
            );
        },
    });
};
