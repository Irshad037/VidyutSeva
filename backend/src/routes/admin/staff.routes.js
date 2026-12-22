import express from "express";
import { createStaff } from "../../controllers/admin/staff.controller.js";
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

export default router;