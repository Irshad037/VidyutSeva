import ApiRoutes from "../utils/ApiRoutes";
import axiosInstance from "./axiosInstance";



export const registerComplaint = async (formData) => {
  const response = await axiosInstance.post(
    ApiRoutes.COMPLAINT.CREATE,
    formData
  );

  return response.data;
};


export const getMyComplaints = async () => {
  const { data } = await axiosInstance.get(
    ApiRoutes.COMPLAINT.MY_COMPLAINT
  );

  return data;
};

export const getComplaintById = async (complaintId) => {
  const { data } = await axiosInstance.get(
    ApiRoutes.COMPLAINT.COMPLAINT_BYID(complaintId)
  );

  return data;
};

export const getNearbyComplaints = async (params) => {
  const { data } = await axiosInstance.get(
    ApiRoutes.COMPLAINT.NEARBY_COMPLAINT,
    { params }
  );

  return data;
};