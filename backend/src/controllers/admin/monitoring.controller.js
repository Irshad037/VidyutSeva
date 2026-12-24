import Complaint from "../../models/Complaint.model.js";

 

const ACTIVE_STATUSES = [
    "Pending",
    "Under Review",
    "Assigned",
    "In Progress",
];

const getPriority = (score) => {
    if (score >= 3) return "High"; // Includes Critical
    if (score === 2) return "Medium";
    return "Low";
};

const priorityScore = {
    $max: {
        $cond: [
            { $in: ["$status", ACTIVE_STATUSES] },
            {
                $switch: {
                    branches: [
                        {
                            case: { $eq: ["$priority", "Critical"] },
                            then: 4,
                        },
                        {
                            case: { $eq: ["$priority", "High"] },
                            then: 3,
                        },
                        {
                            case: { $eq: ["$priority", "Medium"] },
                            then: 2,
                        },
                        {
                            case: { $eq: ["$priority", "Low"] },
                            then: 1,
                        },
                    ],
                    default: 0,
                },
            },
            0,
        ],
    },
};

export const getCityWiseMonitoring = async (req, res) => {
    try {
        const result = await Complaint.aggregate([
            // Only complaints with structured city and area information
            {
                $match: {
                    "location.city": { $exists: true, $ne: "" },
                    "location.area": { $exists: true, $ne: "" },
                },
            },

            {
                $facet: {
                    // Overall dashboard statistics
                    summary: [
                        {
                            $group: {
                                _id: null,
                                total: { $sum: 1 },

                                resolved: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$status", "Resolved"] },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                pending: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Pending", "Under Review"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                progress: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Assigned", "In Progress"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                rejected: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$status", "Rejected"] },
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
                                total: 1,
                                resolved: 1,
                                pending: 1,
                                progress: 1,
                                rejected: 1,
                            },
                        },
                    ],

                    // City-wise statistics
                    cities: [
                        {
                            $group: {
                                _id: {
                                    $toLower: {
                                        $trim: { input: "$location.city" },
                                    },
                                },

                                city: {
                                    $first: {
                                        $trim: { input: "$location.city" },
                                    },
                                },

                                total: { $sum: 1 },

                                resolved: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$status", "Resolved"] },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                pending: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Pending", "Under Review"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                progress: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Assigned", "In Progress"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                areas: { $addToSet: "$location.area" },
                                priorityScore,
                            },
                        },
                        {
                            $project: {
                                _id: 0,
                                id: "$city",
                                city: 1,
                                region: { $literal: "Maharashtra" },
                                total: 1,
                                resolved: 1,
                                pending: 1,
                                progress: 1,
                                areas: { $size: "$areas" },
                                percentage: {
                                    $cond: [
                                        { $gt: ["$total", 0] },
                                        {
                                            $round: [
                                                {
                                                    $multiply: [
                                                        {
                                                            $divide: [
                                                                "$resolved",
                                                                "$total",
                                                            ],
                                                        },
                                                        100,
                                                    ],
                                                },
                                                0,
                                            ],
                                        },
                                        0,
                                    ],
                                },
                                priorityScore: 1,
                            },
                        },
                        {
                            $addFields: {
                                priority: {
                                    $switch: {
                                        branches: [
                                            {
                                                case: { $gte: ["$priorityScore", 3] },
                                                then: "High",
                                            },
                                            {
                                                case: { $eq: ["$priorityScore", 2] },
                                                then: "Medium",
                                            },
                                        ],
                                        default: "Low",
                                    },
                                },
                            },
                        },
                        { $project: { priorityScore: 0 } },
                        { $sort: { total: -1 } },
                    ],

                    // Area-wise statistics
                    areas: [
                        {
                            $group: {
                                _id: {
                                    city: {
                                        $toLower: {
                                            $trim: { input: "$location.city" },
                                        },
                                    },
                                    area: {
                                        $toLower: {
                                            $trim: { input: "$location.area" },
                                        },
                                    },
                                },

                                city: {
                                    $first: {
                                        $trim: { input: "$location.city" },
                                    },
                                },

                                area: {
                                    $first: {
                                        $trim: { input: "$location.area" },
                                    },
                                },

                                complaints: { $sum: 1 },

                                resolved: {
                                    $sum: {
                                        $cond: [
                                            { $eq: ["$status", "Resolved"] },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                pending: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Pending", "Under Review"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                progress: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $in: [
                                                    "$status",
                                                    ["Assigned", "In Progress"],
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },

                                priorityScore,
                            },
                        },
                        {
                            $addFields: {
                                id: {
                                    $concat: ["$city", "::", "$area"],
                                },
                                priority: {
                                    $switch: {
                                        branches: [
                                            {
                                                case: { $gte: ["$priorityScore", 3] },
                                                then: "High",
                                            },
                                            {
                                                case: { $eq: ["$priorityScore", 2] },
                                                then: "Medium",
                                            },
                                        ],
                                        default: "Low",
                                    },
                                },
                            },
                        },
                        {
                            $project: {
                                _id: 0,
                                id: 1,
                                city: 1,
                                area: 1,
                                complaints: 1,
                                resolved: 1,
                                pending: 1,
                                progress: 1,
                                priority: 1,
                            },
                        },
                        { $sort: { complaints: -1 } },
                    ],
                },
            },
        ]);

        const data = result[0];

        const summary = data.summary[0] || {
            total: 0,
            resolved: 0,
            pending: 0,
            progress: 0,
            rejected: 0,
        };

        return res.status(200).json({
            success: true,
            message: "City-wise monitoring data fetched successfully.",
            data: {
                summary,
                cities: data.cities,
                areas: data.areas,
            },
        });
    } catch (error) {
        console.error("City-wise monitoring error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch city-wise monitoring data.",
        });
    }
};
