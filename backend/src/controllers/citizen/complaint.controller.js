
import { randomUUID } from "crypto";
import Complaint from "../../models/Complaint.model.js";
import cloudinary from "../../config/cloudinary.js";
import uploadToCloudinary from "../../utils/uploadToCloudinary.js";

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
            location: {
                latitude: Number(location.latitude),
                longitude: Number(location.longitude),
                address: location.address,
                city: location.city,
                area: location.area,

                geo: {
                    type: "Point",
                    coordinates: [
                        Number(location.longitude),
                        Number(location.latitude),
                    ],
                },
            },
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


const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getNearbyComplaints = async (req, res) => {
    try {
        const {
            latitude,
            longitude,
            radius = 5,
            category,
            status,
            search = "",
            page = 1,
            limit = 10,
        } = req.query;

        // Validate coordinates
        const lat = Number(latitude);
        const lng = Number(longitude);
        const radiusKm = Number(radius);
        const currentPage = Number(page);
        const pageLimit = Number(limit);

        if (
            latitude === undefined ||
            longitude === undefined ||
            !Number.isFinite(lat) ||
            !Number.isFinite(lng) ||
            lat < -90 ||
            lat > 90 ||
            lng < -180 ||
            lng > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid latitude and longitude are required.",
            });
        }

        if (
            !Number.isFinite(radiusKm) ||
            radiusKm <= 0 ||
            radiusKm > 100 ||
            !Number.isInteger(currentPage) ||
            currentPage < 1 ||
            !Number.isInteger(pageLimit) ||
            pageLimit < 1 ||
            pageLimit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid radius or pagination values.",
            });
        }

        // Build filters
        const filters = {};

        if (category && category !== "All Categories") {
            filters.category = category;
        }

        if (status && status !== "All Statuses") {
            filters.status = status;
        }

        if (search.trim()) {
            const searchRegex = new RegExp(
                escapeRegex(search.trim()),
                "i"
            );

            filters.$or = [
                { complaintId: searchRegex },
                { description: searchRegex },
                { category: searchRegex },
                { "location.address": searchRegex },
            ];
        }

        const skip = (currentPage - 1) * pageLimit;

        const result = await Complaint.aggregate([
            {
                $geoNear: {
                    near: {
                        type: "Point",
                        coordinates: [lng, lat],
                    },
                    key: "location.geo",
                    distanceField: "distanceMeters",
                    maxDistance: radiusKm * 1000,
                    spherical: true,
                },
            },
            {
                $facet: {
                    // Statistics for all complaints within the radius
                    stats: [
                        {
                            $group: {
                                _id: null,
                                totalNearby: { $sum: 1 },

                                activeIssues: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    [
                                                        "Pending",
                                                        "Under Review",
                                                        "Assigned",
                                                        "In Progress",
                                                    ],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                criticalIssues: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$priority", "Critical"] },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                resolvedIssues: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$status", "Resolved"] },
                                            1,
                                            0,
                                        ],
                                    },
                                },
                            },
                        },
                        {
                            $project: {
                                _id: 0,
                                totalNearby: 1,
                                activeIssues: 1,
                                criticalIssues: 1,
                                resolvedIssues: 1,
                            },
                        },
                    ],

                    // Filtered complaint list
                    complaints: [
                        { $match: filters },
                        { $sort: { distanceMeters: 1, createdAt: -1 } },
                        { $skip: skip },
                        { $limit: pageLimit },
                        {
                            $addFields: {
                                distanceKm: {
                                    $round: [
                                        { $divide: ["$distanceMeters", 1000] },
                                        2,
                                    ],
                                },
                            },
                        },
                        {
                            $project: {
                                complaintId: 1,
                                category: 1,
                                description: 1,
                                status: 1,
                                priority: 1,
                                location: 1,
                                images: 1,
                                createdAt: 1,
                                distanceKm: 1,
                            },
                        },
                    ],

                    // Count after applying filters
                    filteredCount: [
                        { $match: filters },
                        { $count: "total" },
                    ],
                },
            },
        ]);

        const data = result[0];

        const stats = data.stats[0] || {
            totalNearby: 0,
            activeIssues: 0,
            criticalIssues: 0,
            resolvedIssues: 0,
        };

        const total = data.filteredCount[0]?.total || 0;

        return res.status(200).json({
            success: true,
            message: "Nearby complaints fetched successfully.",
            data: {
                stats,
                complaints: data.complaints,
                pagination: {
                    total,
                    page: currentPage,
                    limit: pageLimit,
                    totalPages: Math.ceil(total / pageLimit),
                },
            },
        });
    } catch (error) {
        console.error("Get nearby complaints error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch nearby complaints.",
        });
    }
};


export const deleteComplaint = async (req, res) => {
  try {
    const { complaintId } = req.params;

    const complaint = await Complaint.findOne({
      complaintId,
      createdBy: req.user._id,
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found.",
      });
    }

    if (complaint.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending complaints can be deleted.",
      });
    }

    // Delete uploaded images from Cloudinary
    if (complaint.images?.length) {
      await Promise.allSettled(
        complaint.images.map((image) =>
          cloudinary.uploader.destroy(image.publicId)
        )
      );
    }

    await complaint.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Complaint deleted successfully.",
    });
  } catch (error) {
    console.error("Delete complaint error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete complaint.",
    });
  }
};

