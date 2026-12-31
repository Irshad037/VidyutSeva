import express from 'express';
import cors from 'cors'
import 'dotenv/config'
import cookieParser from 'cookie-parser';
import connectMongoDB from './src/config/mongodb.js';
import authRoutes from './src/routes/auth.route.js';
import complaintRoutes from "./src/routes/citizen/complaint.routes.js";
import adminStaffRoutes from "./src/routes/admin/staff.routes.js";
import teamRoutes from "./src/routes/admin/team.routes.js";
import monitoringRoutes from "./src/routes/admin/monitoring.routes.js";
import staffRoutes from "./src/routes/staff/staff.routes.js";

import adminSettingsRoutes from "./src/routes/admin/adminSettings.routes.js";

const app = express();

//CORS allow frontend to talk to backend
app.use(cors({
    origin: "http://localhost:5173", // ✅ allow frontend
    credentials: true,               // ✅ allow cookies
}));


// Parse incoming JSON requests (with large payload support)
app.use(express.json({ limit: '30mb' }));
app.use(express.urlencoded({ limit: '30mb', extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send("api is working")

})


app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin/staff", adminStaffRoutes);
app.use("/api/admin/teams", teamRoutes);
app.use("/api/admin/monitoring", monitoringRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/staff", staffRoutes);

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectMongoDB();
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
}

startServer();
