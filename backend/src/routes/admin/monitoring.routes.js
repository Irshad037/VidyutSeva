import express from "express"; 
import { adminOnly } from "../../middleware/adminOnly.js";
import { protectRoute } from "../../middleware/protectRoute.js";
import { getCityWiseMonitoring } from "../../controllers/admin/monitoring.controller.js";

const router = express.Router();

router.get("/city-wise", protectRoute, adminOnly, getCityWiseMonitoring);

export default router;