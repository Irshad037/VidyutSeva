import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import { createStaff } from "../../api/admin/staff";

export const useCreateStaff = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createStaff,

        onSuccess: (response) => {
            toast.success(response.message || "Staff created successfully");

            queryClient.invalidateQueries({
                queryKey: ["admin", "staff"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to create staff"
            );
        },
    });
};