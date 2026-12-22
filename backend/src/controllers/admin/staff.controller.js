import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import User from "../../models/User.model.js";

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