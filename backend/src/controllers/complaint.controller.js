
import { randomUUID } from "crypto";
import Complaint from "../models/complaint.model.js";
import cloudinary from "../config/cloudinary.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

export const registerComplaint = async (req, res) => {
    const uploadedImages = [];

    try {
        // 1. Parse consumer and location information
        const consumer =
            typeof req.body.consumer === "string"
                ? JSON.parse(req.body.consumer)
                : req.body.consumer;

        const location =
            typeof req.body.location === "string"
                ? JSON.parse(req.body.location)
                : req.body.location;

        const { description, category } = req.body;
        console.log("REQUEST BODY:", req.body);
        console.log("CONSUMER:", req.body.consumer);
        console.log("LOCATION:", req.body.location);
        console.log("FILES:", req.files);

        // 2. Validate required fields
        if (
            !consumer?.consumerNumber ||
            !consumer?.consumerName ||
            !consumer?.mobileNumber ||
            !description ||
            !category
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields.",
            });
        }

        // 3. Validate mobile number
        if (!/^[0-9]{10}$/.test(consumer.mobileNumber)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid 10-digit mobile number.",
            });
        }

        // 4. Validate description
        if (description.trim().length > 500) {
            return res.status(400).json({
                success: false,
                message: "Complaint description cannot exceed 500 characters.",
            });
        }

        // 5. Upload images to Cloudinary
        if (req.files?.length) {
            for (const file of req.files) {
                const image = await uploadToCloudinary(file.buffer);
                uploadedImages.push(image);
            }
        }

        // 6. Generate unique complaint ID
        const complaintId = `VS-${randomUUID().slice(0, 8).toUpperCase()}`;

        // 7. Create complaint
        const complaint = await Complaint.create({
            createdBy: req.user._id,
            complaintId,
            consumer,
            location,
            description: description.trim(),
            category,
            images: uploadedImages,
        });

        // 8. Return success response
        return res.status(201).json({
            success: true,
            message: "Complaint registered successfully.",
            data: {
                complaintId: complaint.complaintId,
                complaint: complaint,
            },
        });
    } catch (error) {
        // 9. Delete uploaded images if registration fails
        if (uploadedImages.length) {
            await Promise.allSettled(
                uploadedImages.map((image) =>
                    cloudinary.uploader.destroy(image.publicId, {
                        resource_type: "image",
                    })
                )
            );
        }

        console.error("Complaint registration error:", error);

        if (error.name === "ValidationError" || error instanceof SyntaxError) {
            return res.status(400).json({
                success: false,
                message: error.message || "Invalid complaint data.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to register complaint.",
        });
    }
};
 

// GET: Fetch logged-in citizen's complaints
export const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            createdBy: req.user._id,
        })
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            data: {
                complaints,
                total: complaints.length,
            },
        });

    } catch (error) {
        console.error("Get my complaints:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch complaints.",
        });
    }
};

// GET: Fetch single complaint details
export const getComplaintById = async (req, res) => {
    try {
        const { complaintId } = req.params;

        const complaint = await Complaint.findOne({
            complaintId,
            createdBy: req.user._id,
        })
            .populate("assignedTeam", "name email phone department designation")
            .populate("assignedTechnician", "name email phone department designation")
            .lean();

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found.",
            });
        }

        return res.status(200).json({
            success: true,
            data: { complaint },
        });

    } catch (error) {
        console.error("Get complaint details:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch complaint details.",
        });
    }
};

 
