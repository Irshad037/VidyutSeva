import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";

 

export const createStaff = async (staffData) => {
  const { data } = await axiosInstance.post(
    ApiRoutes.ADMIN.STAFF.CREATE,
    staffData
  );

  return data;
};