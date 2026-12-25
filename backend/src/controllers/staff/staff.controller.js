import Team from "../../models/Team.model.js";
 

export const getMyTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      members: req.user._id,
    })
      .populate("members", "name email phone designation status")
      .populate("teamLead", "name email phone designation status")
      .sort({ createdAt: -1 });

    if (!teams.length) {
      return res.status(404).json({
        success: false,
        message: "You are not assigned to any team yet.",
        teams: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Your teams fetched successfully.",
      totalTeams: teams.length,
      teams,
    });
  } catch (error) {
    console.error("Get My Teams Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your teams.",
    });
  }
};
