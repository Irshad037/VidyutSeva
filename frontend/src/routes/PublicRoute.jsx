import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/auth/useAuth";
const PublicRoute = () => {
    const { data, isPending, isError } = useAuth();


    if (isPending) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#61197B] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    // Not logged in
    if (isError || !data?.user) {
        return <Outlet />;
    }

    // Already logged in
    const role = data.user.role; 

    if ( data?.user?.mustChangePassword) {
        return <Navigate to="/settings" replace />;
    }

    if (role === "admin") {
        return <Navigate to="/admin/dashboard" replace />;
    }

    if (role === "citizen") {
        return <Navigate to="/citizen/complaint" replace />;
    }

    if (role === "technician") {
        return <Navigate to="/technician/dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
};

export default PublicRoute;