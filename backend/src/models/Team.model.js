
import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        department: {
            type: String,
            required: true,
            enum: [
                "Electrical",
                "Maintenance",
                "Operations",
                "Customer Support",
            ],
        },

        workLocation: {
            type: String,
            required: true,
            trim: true,
        },

        members: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },
        ],

        teamLead: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

teamSchema.index({ name: 1 });

const Team = mongoose.model("Team", teamSchema);

export default Team;
