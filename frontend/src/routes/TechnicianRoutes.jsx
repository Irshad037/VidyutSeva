
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../layouts/Layout"; 
import TechnicianDashboard from "../pages/admin/technician/TechnicianDashboard";

const Technician = () => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TechnicianDashboard />} />
      </Routes>
    </Layout>
  );
};

export default Technician;
