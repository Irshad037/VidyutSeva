import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";



export const registerComplaint = async (formData) => {
  const response = await axiosInstance.post(
    ApiRoutes.CITIZEN.COMPLAINT.CREATE,
    formData
  );

  return response.data;
};


export const getMyComplaints = async () => {
  const { data } = await axiosInstance.get(
    ApiRoutes.CITIZEN.COMPLAINT.MY_COMPLAINT
  );

  return data;
};

export const getComplaintById = async (complaintId) => {
  const { data } = await axiosInstance.get(
    ApiRoutes.CITIZEN.COMPLAINT.COMPLAINT_BYID(complaintId)
  );

  return data;
};

export const getNearbyComplaints = async (params) => {
  const { data } = await axiosInstance.get(
    ApiRoutes.CITIZEN.COMPLAINT.NEARBY_COMPLAINT,
    { params }
  );

  return data;
};

export const deleteComplaint = async (complaintId) => {
  const { data } = await axiosInstance.delete(
    ApiRoutes.CITIZEN.COMPLAINT.DELETE_BYID(complaintId)
  );

  return data;
};