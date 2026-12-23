
import mongoose from "mongoose";
import Team from "../../models/Team.model.js";
import User from "../../models/User.model.js";  
import Complaint from "../../models/Complaint.model.js";

// CREATE TEAM
export const createTeam = async (req, res) => {
    try {
        const {
            name,
            department,
            workLocation,
            members,
            teamLead,
        } = req.body;

        // Required field validation
        if (
            !name?.trim() ||
            !department ||
            !workLocation?.trim() ||
            !Array.isArray(members) ||
            members.length === 0 ||
            !teamLead
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required team details.",
            });
        }

        // Remove duplicate member IDs
        const uniqueMembers = [...new Set(members.map(String))];

        // Validate ObjectIds
        const allIds = [...uniqueMembers, String(teamLead)];

        if (allIds.some((id) => !mongoose.isValidObjectId(id))) {
            return res.status(400).json({
                success: false,
                message: "Invalid staff member or team leader ID.",
            });
        }

        // Team leader must be a selected member
        if (!uniqueMembers.includes(String(teamLead))) {
            return res.status(400).json({
                success: false,
                message: "Team leader must be one of the selected members.",
            });
        }

        // Validate department
        const allowedDepartments = [
            "Electrical",
            "Maintenance",
            "Operations",
            "Customer Support",
        ];

        if (!allowedDepartments.includes(department)) {
            return res.status(400).json({
                success: false,
                message: "Invalid department.",
            });
        }

        // Check duplicate team name
        const existingTeam = await Team.findOne({
            name: {
                $regex: `^${name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
                $options: "i",
            },
        });

        if (existingTeam) {
            return res.status(409).json({
                success: false,
                message: "A team with this name already exists.",
            });
        }

        // Check that all selected users exist and are active technicians
        const staffMembers = await User.find({
            _id: { $in: uniqueMembers },
            role: "technician",
            status: "active",
        }).select("_id department");

        if (staffMembers.length !== uniqueMembers.length) {
            return res.status(400).json({
                success: false,
                message: "One or more selected staff members are invalid or inactive.",
            });
        }

        // Ensure all members belong to the selected department
        const wrongDepartment = staffMembers.some(
            (member) => member.department !== department
        );

        if (wrongDepartment) {
            return res.status(400).json({
                success: false,
                message: "All team members must belong to the selected department.",
            });
        }

        const team = await Team.create({
            name: name.trim(),
            department,
            workLocation: workLocation.trim(),
            members: uniqueMembers,
            teamLead,
            createdBy: req.user._id,
        });

        const populatedTeam = await Team.findById(team._id)
            .populate("members", "name email phone designation department")
            .populate("teamLead", "name email phone designation");

        return res.status(201).json({
            success: true,
            message: "Team created successfully.",
            data: {
                team: populatedTeam,
            },
        });

    } catch (error) {
        console.error("Create team error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};


// GET ALL TEAMS
export const getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate("members", "name email phone designation department status")
            .populate("teamLead", "name email phone designation")
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Teams fetched successfully.",
            count: teams.length,
            data: {
                teams,
            },
        });

    } catch (error) {
        console.error("Get teams error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};


// DELETE TEAM
export const deleteTeam = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid team ID.",
            });
        }

        const team = await Team.findById(id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found.",
            });
        }

        // Do not delete a team that is referenced by complaints
        const assignedComplaint = await Complaint.exists({
            assignedTeam: id,
        });

        if (assignedComplaint) {
            return res.status(409).json({
                success: false,
                message: "This team is assigned to complaints and cannot be deleted.",
            });
        }

        await Team.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Team deleted successfully.",
            data: {
                teamId: id,
            },
        });

    } catch (error) {
        console.error("Delete team error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};
