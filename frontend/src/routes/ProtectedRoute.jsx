
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/auth/useAuth";

const ProtectedRoute = ({ allowedRoles }) => {
    const { data, isPending, isError } = useAuth();

    if (isPending) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#61197B] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    // User is not authenticated
    if (isError || !data?.user) {
        return <Navigate to="/login" replace />;
    }

    // Check user role
    const role = data.user.role;

    if (!allowedRoles.includes(role)) {
        const dashboardRoutes = {
            admin: "/admin/dashboard",
            citizen: "/citizen/complaint",
            technician: "/technician/dashboard",
        };

        return (
            <Navigate
                to={dashboardRoutes[role] || "/login"}
                replace
            />
        );
    }

    return <Outlet />;
};

export default ProtectedRoute;
