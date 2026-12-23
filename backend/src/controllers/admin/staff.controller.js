import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import User from "../../models/User.model.js";
import mongoose from "mongoose";

const departments = [
  "Electrical",
  "Maintenance",
  "Operations",
  "Customer Support",
];

const designations = [
  "Technician",
  "Repair Team",
  "Department Officer",
];

const statuses = ["active", "inactive", "on_leave"];

export const createStaff = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      location,
      department,
      designation,
      status = "active",
    } = req.body;

    // Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !location?.trim() ||
      !department ||
      !designation
    ) {
      return res.status(400).json({
        success: false,
        message: "All staff fields are required.",
      });
    }

    // Validate email
    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address.",
      });
    }

    // Validate department, designation and status
    if (!departments.includes(department)) {
      return res.status(400).json({
        success: false,
        message: "Invalid department.",
      });
    }

    if (!designations.includes(designation)) {
      return res.status(400).json({
        success: false,
        message: "Invalid designation.",
      });
    }

    if (!statuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account status.",
      });
    }

    // Check existing email
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Generate a secure temporary password
    const temporaryPassword = randomBytes(12).toString("base64url");

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      temporaryPassword,
      salt
    );

    // Create staff account
    const staff = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password: hashedPassword,
      role: "technician",
      status,
      isVerified: false,
      department,
      designation,
      workLocation: location.trim(),
      mustChangePassword: true,
    });

    return res.status(201).json({
      success: true,
      message: "Staff account created successfully.",
      data: {
        staff: {
          _id: staff._id,
          name: staff.name,
          email: staff.email,
          phone: staff.phone,
          role: staff.role,
          department: staff.department,
          designation: staff.designation,
          workLocation: staff.workLocation,
          status: staff.status,
          createdAt: staff.createdAt,
          mustChangePassword: true,
        },
        temporaryPassword,
      },
    });
  } catch (error) {
    console.error("Create staff error:", error);

    // Handle duplicate email race condition
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create staff account.",
    });
  }
};

export const getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: "technician" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Staff fetched successfully.",
      count: staff.length,
      data: {
        staff,
      },
    });

  } catch (error) {
    console.error("Get All Staff Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch staff members.",
    });
  }
};


// UPDATE STAFF
export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID.",
      });
    }

    const {
      name,
      email,
      phone,
      department,
      designation,
      workLocation,
      status,
    } = req.body;

    // Only allow these fields to be updated
    const allowedFields = {
      name,
      email,
      phone,
      department,
      designation,
      workLocation,
      status,
    };

    const updateData = Object.fromEntries(
      Object.entries(allowedFields).filter(
        ([, value]) => value !== undefined
      )
    );

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided for update.",
      });
    }

    // Check staff exists
    const staff = await User.findOne({
      _id: id,
      role: "technician",
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found.",
      });
    }

    // Check duplicate email
    if (email && email.toLowerCase() !== staff.email.toLowerCase()) {
      const existingUser = await User.findOne({
        email: email.toLowerCase(),
        _id: { $ne: id },
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email is already registered.",
        });
      }

      updateData.email = email.toLowerCase();
    }

    const updatedStaff = await User.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        returnDocument: "after",
        runValidators: true,
      }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: "Staff updated successfully.",
      data: {
        staff: updatedStaff,
      },
    });

  } catch (error) {
    console.error("Update staff error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


// DELETE STAFF (SOFT DELETE)
export const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID.",
      });
    }

    // Permanently delete only technician users
    const deletedStaff = await User.findOneAndDelete({
      _id: id,
      role: "technician",
    });

    if (!deletedStaff) {
      return res.status(404).json({
        success: false,
        message: "Staff member not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Staff permanently deleted successfully.",
      data: {
        staffId: deletedStaff._id,
      },
    });

  } catch (error) {
    console.error("Delete staff error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};