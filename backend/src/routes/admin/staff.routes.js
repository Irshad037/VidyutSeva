import express from "express";
import { createStaff, getAllStaff, updateStaff, deleteStaff } from "../../controllers/admin/staff.controller.js";
import { protectRoute } from "../../middleware/protectRoute.js"; 
import { adminOnly } from "../../middleware/adminOnly.js";

const router = express.Router();

// Only admins can create staff
 

router.post("/", protectRoute, adminOnly, createStaff);
router.get("/", protectRoute, adminOnly, getAllStaff);

router.put("/:id", protectRoute, adminOnly, updateStaff);
router.delete("/:id", protectRoute, adminOnly, deleteStaff);

export default router;