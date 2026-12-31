import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";



// GET admin profile
export const getAdminProfile = async () => {
    const response = await axiosInstance.get(
        ApiRoutes.ADMIN.ADMIN_SETTINGS.PROFILE
    );

    return response.data.data.profile;
};

// UPDATE admin profile
export const updateAdminProfile = async (profileData) => {
    const response = await axiosInstance.put(
        ApiRoutes.ADMIN.ADMIN_SETTINGS.PROFILE,
        profileData
    );

    return response.data;
};