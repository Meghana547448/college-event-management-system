const Event = require("../models/Event");
const User = require("../models/User");
const Registration = require("../models/Registration");

const getDashboardStats = async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();
    const totalStudents = await User.countDocuments({
      role: "student",
    });
    const totalRegistrations = await Registration.countDocuments();

    res.status(200).json({
      totalEvents,
      totalStudents,
      totalRegistrations,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};