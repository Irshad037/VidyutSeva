
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerComplaint } from "../../../api/citizen/complaint";

export const useRegisterComplaint = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: registerComplaint,

    onSuccess: (data) => {
      console.log("Complaint registered:", data);
      queryClient.invalidateQueries({
        queryKey: ["my-complaints"],
      });
    },

    onError: (error) => {
      console.error(
        "Complaint registration failed:",
        error.response?.data || error.message
      );
    },
  });
};
