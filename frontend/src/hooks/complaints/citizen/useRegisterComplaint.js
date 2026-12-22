
import { useMutation } from "@tanstack/react-query"; 
import { registerComplaint } from "../../../api/citizen/complaint";

export const useRegisterComplaint = () => {
  return useMutation({
    mutationFn: registerComplaint,

    onSuccess: (data) => {
      console.log("Complaint registered:", data);
    },

    onError: (error) => {
      console.error(
        "Complaint registration failed:",
        error.response?.data || error.message
      );
    },
  });
};
