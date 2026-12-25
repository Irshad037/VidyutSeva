 import express from "express"; 
import { getMyTeams } from "../../controllers/staff/staff.controller.js";
import { protectRoute } from "../../middleware/protectRoute.js";

const router = express.Router();

// Get logged-in technician's team
router.get("/my-team",protectRoute, getMyTeams);

export default router;