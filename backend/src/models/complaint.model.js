
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      trim: true,
    },
    // User who registered this complaint
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Consumer information
    consumer: {
      consumerNumber: {
        type: String,
        required: true,
        trim: true,
      },
      consumerName: {
        type: String,
        required: true,
        trim: true,
      },
      address: {
        type: String,
        trim: true,
      },
      pincode: {
        type: String,
        trim: true,
      },
      email: {
        type: String,
        lowercase: true,
        trim: true,
      },
      mobileNumber: {
        type: String,
        required: true,
        trim: true,
      },
    },

    // Issue location 
    location: {
      latitude: {
        type: Number,
      },
      longitude: {
        type: Number,
      },
      address: {
        type: String,
        trim: true,
      },
      city: {
        type: String,
        trim: true,
        index: true,
      },
      area: {
        type: String,
        trim: true,
        index: true,
      },
      geo: {
        type: {
          type: String,
          enum: ["Point"],
          default: "Point",
        },
        coordinates: {
          type: [Number], // [longitude, latitude]
        },
      },
    },

    // Complaint details
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    category: {
      type: String,
      enum: [
        "Power outage",
        "Transformer issue",
        "Streetlight issue",
        "Meter issue",
        "Electricity bill issue",
        "Voltage fluctuation",
        "Other",
      ],
      required: true,
    },

    // Uploaded complaint images
    images: [
      {
        url: {
          type: String,
        },
        publicId: {
          type: String,
        },
      },
    ],

    // Complaint tracking
    status: {
      type: String,
      enum: [
        "Pending",
        "Under Review",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected",
      ],
      default: "Pending",
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },

    // AI analysis
    aiAnalysis: {
      identifiedCategory: {
        type: String,
      },
      summary: {
        type: String,
      },
      isDuplicate: {
        type: Boolean,
        default: false,
      },
      similarComplaints: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Complaint",
        },
      ],
      processedAt: {
        type: Date,
      },
    },

    //  repair team assignment
    assignedTeam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    assignedTechnician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Supervisor approval
    approval: {
      isApproved: {
        type: Boolean,
        default: false,
      },
      approvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Staff",
        default: null,
      },
      approvedAt: {
        type: Date,
      },
    },

    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Geospatial index for nearby complaint detection
complaintSchema.index({
  "location.geo": "2dsphere",
});

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;
