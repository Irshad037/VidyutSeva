import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";

export const getMyTeam = async () => {
  const { data } = await axiosInstance.get(ApiRoutes.STAFF.MY_TEAM);
  return data;
};