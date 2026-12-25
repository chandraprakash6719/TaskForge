
const Activity = require("../models/Activity");

const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user.id
    })
      .populate("task", "title")
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      activities
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getActivities };
