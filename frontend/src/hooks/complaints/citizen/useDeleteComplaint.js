import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteComplaint } from "../../../api/citizen/complaint";

export const useDeleteComplaint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteComplaint,

    onSuccess: (data) => {
      toast.success(data.message || "Complaint deleted successfully.");

      queryClient.invalidateQueries({
        queryKey: ["my-complaints"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to delete complaint."
      );
    },
  });
};