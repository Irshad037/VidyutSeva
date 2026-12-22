
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    // User Role
    role: {
      type: String,
      enum: ["admin", "citizen", "technician"],
      default: "citizen",
      required: true,
    },

    // Account Status
    status: {
      type: String,
      enum: ["active", "inactive", "on_leave"],
      default: "active",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // Citizen Address
    address: {
      street: {
        type: String,
        trim: true,
      },
      area: {
        type: String,
        trim: true,
      },
      city: {
        type: String,
        trim: true,
      },
      state: {
        type: String,
        trim: true,
      },
      pincode: {
        type: String,
        trim: true,
      },
    },

    // Staff Information
    department: {
      type: String,
      enum: [
        "Electrical",
        "Maintenance",
        "Operations",
        "Customer Support",
      ],
    },

    designation: {
      type: String,
      enum: [
        "Technician",
        "Repair Team",
        "Department Officer",
      ],
    },
    workLocation: {
      type: String,
      trim: true,
    },
    mustChangePassword: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);


const User = mongoose.model("User", userSchema);

export default User;
