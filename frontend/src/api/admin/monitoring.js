import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";

 
export const getCityWiseMonitoring = async () => {
    const { data } = await axiosInstance.get(
        ApiRoutes.ADMIN.MONITORING.CITY_WISE
    );

    return data;
};
