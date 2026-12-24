
import express from "express";
import { deleteComplaint, getComplaintById, getMyComplaints, getNearbyComplaints, registerComplaint } from "../../controllers/citizen/complaint.controller.js"; 
import upload from "../../middleware/upload.middleware.js";
import { protectRoute } from "../../middleware/protectRoute.js";

const router = express.Router();

router.post( "/register", upload.array("images", 5),protectRoute, registerComplaint );
router.get("/my-complaints", protectRoute, getMyComplaints);
router.get("/nearby", protectRoute, getNearbyComplaints);
router.get("/:complaintId", protectRoute, getComplaintById);


router.delete("/:complaintId", protectRoute, deleteComplaint);

export default router;
