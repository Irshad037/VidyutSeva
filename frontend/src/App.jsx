import React, { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom';
import About from './pages/about/About';
import Layout from './layouts/Layout';
import CommonRoutes from './routes/CommonRoutes';
import Technician from './routes/TechnicianRoutes';
import AdminRoutes from './routes/AdminRoutes';
import CitizenRoutes from './routes/CitizenRoutes';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import PublicRoute from './routes/PublicRoute';

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => {
    setIsOpen(prev => !prev);
  };
  return (
    <Routes>
      {/*Auth */}
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/*admin */}
      <Route path="/admin/*" element={<AdminRoutes />} />

      {/*admin */}
      <Route path="/citizen/*" element={<CitizenRoutes />} />

      <Route path="/technician/*" element={<Technician />} />

      {/*common */}
      <Route path="/*" element={<CommonRoutes />} />
    </Routes>
  )
}

export default App

