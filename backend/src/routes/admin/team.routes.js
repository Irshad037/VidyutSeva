
import express from "express";

import {
    createTeam,
    getAllTeams,
    deleteTeam,
} from "../../controllers/admin/team.controller.js";
import { protectRoute } from "../../middleware/protectRoute.js"; 
import { adminOnly } from "../../middleware/adminOnly.js";
const router = express.Router();

router.use(protectRoute, adminOnly);

router.post("/", createTeam);
router.get("/", getAllTeams);
router.delete("/:id", deleteTeam);

export default router;
