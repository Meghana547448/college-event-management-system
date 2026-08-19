const express = require("express");
const router = express.Router();

const {
  registerEvent,
  getMyRegistrations,
  cancelRegistration,
  getAllRegistrations,
  scanAttendance,
} = require("../controllers/registrationController");

const verifyToken = require("../middleware/authMiddleware");

// ======================
// Register for Event
// ======================
router.post("/register", verifyToken, registerEvent);

// ======================
// View My Registered Events
// ======================
router.get("/my-events", verifyToken, getMyRegistrations);

// ======================
// View All Registrations (Admin)
// ======================
router.get("/", verifyToken, getAllRegistrations);

// ======================
// Scan QR & Mark Attendance
// ======================
router.put("/scan", verifyToken, scanAttendance);

// ======================
// Cancel Registration
// ======================
router.put("/cancel/:id", verifyToken, cancelRegistration);

module.exports = router;