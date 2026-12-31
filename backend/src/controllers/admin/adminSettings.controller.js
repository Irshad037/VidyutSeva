import User from "../../models/User.model.js";

 

// GET /api/admin/settings/profile
export const getAdminProfile = async (req, res) => {
  try {
    const profile = await User.findById(req.user._id).select(
      "name email phone department designation role"
    );

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Admin profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: { profile },
    });
  } catch (error) {
    console.error("Get admin profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin profile",
    });
  }
};

// PUT /api/admin/settings/profile
export const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, phone, department, designation } = req.body;

    // Update only fields that are allowed in the profile form.
    const allowedFields = [
      "name",
      "email",
      "phone",
      "department",
      "designation",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // Validate required fields if supplied.
    if (updates.name !== undefined && !updates.name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty",
      });
    }

    if (updates.email !== undefined && !updates.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email cannot be empty",
      });
    }

    if (updates.phone !== undefined && !updates.phone.trim()) {
      return res.status(400).json({
        success: false,
        message: "Phone cannot be empty",
      });
    }

    if (updates.name !== undefined) {
      updates.name = updates.name.trim();
    }

    if (updates.email !== undefined) {
      updates.email = updates.email.trim().toLowerCase();
    }

    if (updates.phone !== undefined) {
      updates.phone = updates.phone.trim();
    }

    // Allow clearing optional department/designation fields.
    if (updates.department === "") updates.department = undefined;
    if (updates.designation === "") updates.designation = undefined;

    const admin = await User.findOne({
      _id: req.user._id,
      role: "admin",
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    Object.assign(admin, updates);
    await admin.save();

    const profile = await User.findById(admin._id).select(
      "name email phone department designation role"
    );

    return res.status(200).json({
      success: true,
      message: "Admin profile updated successfully",
      data: { profile },
    });
  } catch (error) {
    console.error("Update admin profile error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update admin profile",
    });
  }
};
