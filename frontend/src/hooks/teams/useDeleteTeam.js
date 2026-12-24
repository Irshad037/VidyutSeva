import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import { deleteTeam } from "../../api/admin/team";

export const useDeleteTeam = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTeam,

        onSuccess: (response) => {
            toast.success(response.message || "Team deleted successfully.");

            queryClient.invalidateQueries({
                queryKey: ["admin", "teams"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to delete team."
            );
        },
    });
};