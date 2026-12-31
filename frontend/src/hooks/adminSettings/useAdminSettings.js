import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
 

import { toast } from "sonner";
import { getAdminProfile, updateAdminProfile } from "../../api/admin/adminSettings";

// GET ADMIN PROFILE
export const useAdminProfile = () => {
  return useQuery({
    queryKey: ["adminProfile"],
    queryFn: getAdminProfile,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

// UPDATE ADMIN PROFILE
export const useUpdateAdminProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminProfile,

    onSuccess: (response) => {
      queryClient.setQueryData(
        ["adminProfile"],
        response.data.profile
      );

      toast.success(
        response.message || "Profile updated successfully"
      );
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    },
  });
};