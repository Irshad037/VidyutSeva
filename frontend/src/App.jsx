
import { Navigate, Route, Routes } from "react-router-dom";

import CommonRoutes from "./routes/CommonRoutes";
import Technician from "./routes/TechnicianRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import CitizenRoutes from "./routes/CitizenRoutes";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

import PublicRoute from "./routes/PublicRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import { Toaster } from "sonner";
import AdminSettings from "./pages/admin/settings/AdminSettings";

const App = () => {
    return (
        <>
            <Toaster position="top-right" richColors />
            <Routes>

                {/* Public Authentication Routes */}
                <Route element={<PublicRoute />}>
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Route>

                {/* Admin Routes */}
                <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                    <Route path="/admin/*" element={<AdminRoutes />} />
                </Route>

                {/* Citizen Routes */}
                <Route element={<ProtectedRoute allowedRoles={["citizen"]} />}>
                    <Route path="/citizen/*" element={<CitizenRoutes />} />
                </Route>

                {/* Technician Routes */}
                <Route element={<ProtectedRoute allowedRoles={["technician"]} />}>
                    <Route path="/technician/*" element={<Technician />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={["admin", "technician"]} />}>
                    <Route path="/settings" element={<AdminSettings />} />
                </Route>

                {/* Common Routes */}
                <Route path="/*" element={<CommonRoutes />} />

            </Routes>
        </>

    );
};

export default App;
