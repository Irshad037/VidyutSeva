
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import { deleteStaff } from "../../api/admin/staff";

export const useDeleteStaff = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteStaff,

        onSuccess: (data) => {
            toast.success(data.message || "Staff deleted successfully.");

            queryClient.invalidateQueries({
                queryKey: ["admin", "staff"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to delete staff."
            );
        },
    });
};
