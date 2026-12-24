import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner"; 
import { createTeam } from "../../api/admin/team";

export const useCreateTeam = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTeam,

        onSuccess: (response) => {
            toast.success(response.message || "Team created successfully.");

            queryClient.invalidateQueries({
                queryKey: ["admin", "teams"],
            });
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message || "Failed to create team."
            );
        },
    });
};