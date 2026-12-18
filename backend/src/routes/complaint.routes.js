
import express from "express";
import { registerComplaint } from "../controllers/complaint.controller.js"; 
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post( "/register", upload.array("images", 5), registerComplaint );

export default router;
