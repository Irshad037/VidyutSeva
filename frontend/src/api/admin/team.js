 
import ApiRoutes from "../../utils/ApiRoutes";
import axiosInstance from "../axiosInstance";

export const getAllTeams = async () => {
    const { data } = await axiosInstance.get(ApiRoutes.ADMIN.TEAM.ALL_TEAM,);
    return data;
};

export const createTeam = async (teamData) => {
    const { data } = await axiosInstance.post(ApiRoutes.ADMIN.TEAM.CREATE, teamData);
    return data;
};

export const deleteTeam = async (id) => {
    const { data } = await axiosInstance.delete(ApiRoutes.ADMIN.TEAM.DELETE_BYID(id));
    return data;
};