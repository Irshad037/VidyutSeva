
import express from "express"; 
 
import { getAdminProfile, updateAdminProfile } from "../../controllers/admin/adminSettings.controller.js";
import { protectRoute } from "../../middleware/protectRoute.js";

const router = express.Router();

const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
    });
  }

  next();
};

router.get("/profile", protectRoute, adminOnly, getAdminProfile);
router.put("/profile", protectRoute, adminOnly, updateAdminProfile);

export default router;
