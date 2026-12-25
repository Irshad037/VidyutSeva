
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../layouts/Layout"; 
import TechnicianDashboard from "../pages/technician/TechnicianDashboard";
import MyTeam from "../pages/technician/MyTeam";

const Technician = () => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TechnicianDashboard />} />
        <Route path="my-team" element={<MyTeam />} />
      </Routes>
    </Layout>
  );
};

export default Technician;
