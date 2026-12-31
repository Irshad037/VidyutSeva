const ApiRoutes = {
    AUTHS: {
        LOGIN: "/auth/login",
        SIGNUP: "/auth/signup",
        LOGOUT: "/auth/logout",
        GETME: "/auth/me",
        RESET_PASSWORD: "/auth/change-password",
    },
    CITIZEN: {
        COMPLAINT: {
            CREATE: "complaints/register",
            MY_COMPLAINT: "/complaints/my-complaints",
            NEARBY_COMPLAINT: "/complaints/nearby",
            COMPLAINT_BYID: (complaintId) => `/complaints/${complaintId}`,
            DELETE_BYID: (complaintId) => `/complaints/${complaintId}`,
        },
    },

    ADMIN: {
        STAFF: {
            CREATE: "/admin/staff",
            ALL_STAFF: "/admin/staff",
            UPDATE_BYID: (id) => `/admin/staff/${id}`,
            DELETE_BYID: (id) => `/admin/staff/${id}`,
        },
        TEAM: {
            CREATE: "/admin/teams",
            ALL_TEAM: "/admin/teams",
            UPDATE_BYID: (id) => `/admin/teams/${id}`,
            DELETE_BYID: (id) => `/admin/teams/${id}`,
        },
        MONITORING: {
            CITY_WISE: "/admin/monitoring/city-wise",
        },
        ADMIN_SETTINGS: {
            PROFILE: "/admin/settings/profile",
        },
    },

    STAFF: {
        MY_TEAM: "/staff/my-team"
    },
};

export default ApiRoutes;