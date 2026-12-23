import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";

 

export const createStaff = async (staffData) => {
  const { data } = await axiosInstance.post(
    ApiRoutes.ADMIN.STAFF.CREATE,
    staffData
  );

  return data;
};

export const getAllStaff = async () => {
    const { data } = await axiosInstance.get(ApiRoutes.ADMIN.STAFF.ALL_STAFF);

    return data;
};

// Update staff
export const updateStaff = async ({ id, staffData }) => {
    const { data } = await axiosInstance.put(
       ApiRoutes.ADMIN.STAFF.UPDATE_BYID(id),
        staffData
    );
    return data;
};

// Permanently delete staff
export const deleteStaff = async (id) => {
    const { data } = await axiosInstance.delete(ApiRoutes.ADMIN.STAFF.DELETE_BYID(id),);
    return data;
};