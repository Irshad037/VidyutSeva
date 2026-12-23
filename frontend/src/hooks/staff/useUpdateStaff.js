
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateStaff } from  "../../api/admin/staff";

export const useUpdateStaff = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateStaff,

        onSuccess: (data) => {
            toast.success(data.message || "Staff updated successfully.");

            queryClient.invalidateQueries({
                queryKey: ["admin", "staff"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to update staff."
            );
        },
    });
};
