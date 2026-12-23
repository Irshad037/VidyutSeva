import express from "express";
import { createStaff, getAllStaff, updateStaff, deleteStaff } from "../../controllers/admin/staff.controller.js";
import { protectRoute } from "../../middleware/protectRoute.js";

const router = express.Router();

// Only admins can create staff
const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
    });
  }

  next();
};

router.post("/", protectRoute, adminOnly, createStaff);
router.get("/", protectRoute, adminOnly, getAllStaff);

router.put("/:id", protectRoute, adminOnly, updateStaff);
router.delete("/:id", protectRoute, adminOnly, deleteStaff);

export default router;