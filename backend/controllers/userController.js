const User = require("../models/User");

// ======================
// Get Logged-in User Profile
// ======================
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Update Logged-in User Profile
// ======================
const updateProfile = async (req, res) => {
  try {
    const { name, usn, email, department, year } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.name = name || user.name;
    user.usn = usn || user.usn;
    user.email = email || user.email;
    user.department = department || user.department;
    user.year = year || user.year;

    const updatedUser = await user.save();

    res.status(200).json({
      message: "Profile Updated Successfully",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        usn: updatedUser.usn,
        email: updatedUser.email,
        department: updatedUser.department,
        year: updatedUser.year,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Export
// ======================
module.exports = {
  getProfile,
  updateProfile,
};