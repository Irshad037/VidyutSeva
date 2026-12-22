
import ApiRoutes from "../utils/ApiRoutes";
import axiosInstance from "./axiosInstance";

export const signupUser = async (userData) => {
    const response = await axiosInstance.post(
        ApiRoutes.AUTHS.SIGNUP,
        userData
    );

    return response.data;
};

export const loginUser = async (userData) => {
    const response = await axiosInstance.post(
        ApiRoutes.AUTHS.LOGIN,
        userData
    );

    return response.data;
};

export const getCurrentUser = async () => {
    const { data } = await axiosInstance.get(ApiRoutes.AUTHS.GETME,);
    return {
        success: true,
        user: data
    };
};

export const logoutUser = async () => {
    const { data } = await axiosInstance.post(ApiRoutes.AUTHS.LOGOUT);
    return data;
};

export const changePassword = async (passwordData) => {
    const { data } = await axiosInstance.patch(
        ApiRoutes.AUTHS.RESET_PASSWORD,
        passwordData
    );

    return data;
};

