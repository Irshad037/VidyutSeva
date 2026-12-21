const ApiRoutes = {
    AUTHS: {
        LOGIN: "/auth/login",
        SIGNUP: "/auth/signup",
        LOGOUT: "/auth/logout",
        GETME: "/auth/me",
    },
    COMPLAINT: {
        CREATE: "complaints/register",
        MY_COMPLAINT: "/complaints/my-complaints",
        NEARBY_COMPLAINT: "/complaints/nearby",
        COMPLAINT_BYID: (complaintId) => `/complaints/${complaintId}`,
    },
};

export default ApiRoutes;