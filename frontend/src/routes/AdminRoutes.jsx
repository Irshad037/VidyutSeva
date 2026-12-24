import React from 'react'
import Layout from '../layouts/Layout'
import { Navigate, Route, Routes } from 'react-router-dom'
import AdminDashboard from '../pages/admin/dashboard/AdminDashboard'
import ComplaintManagement from '../pages/admin/complaint/ComplaintManagement'
import ActivityLog from '../pages/admin/activityLog/ActivityLog'
import StaffManagement from '../pages/admin/staff/StaffManagement'
import CityWiseMonitoring from '../pages/admin/monitoring/CityWiseMonitoring'
import Notifications from '../pages/admin/notifications/Notifications'
import AdminSettings from '../pages/admin/settings/AdminSettings'
import TeamManagement from '../pages/admin/teams/TeamManagement'

const AdminRoutes = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="complaints" element={<ComplaintManagement />} />
                <Route path="activity-log" element={<ActivityLog />} />
                <Route path="staff" element={<StaffManagement />} />
                <Route path="/teams" element={<TeamManagement />} />
                <Route path="city-monitoring" element={<CityWiseMonitoring />} />
                <Route path="notifications" element={<Notifications />} /> 
            </Routes>
        </Layout>
    )
}

export default AdminRoutes  