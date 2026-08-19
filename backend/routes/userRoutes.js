const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
} = require("../controllers/userController");

const verifyToken = require("../middleware/authMiddleware");

// ======================
// Get Logged-in User Profile
// ======================
router.get("/profile", verifyToken, getProfile);

// ======================
// Update Logged-in User Profile
// ======================
router.put("/profile", verifyToken, updateProfile);

module.exports = router;