const express = require("express");
const router = express.Router();

const {
    createEvent,
    getAllEvents,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

const verifyToken = require("../middleware/authMiddleware");

// ======================
// Create Event
// ======================
router.post("/", verifyToken, createEvent);

// ======================
// Get All Events
// ======================
router.get("/", getAllEvents);

// ======================
// Update Event
// ======================
router.put("/:id", verifyToken, updateEvent);

// ======================
// Delete Event
// ======================
router.delete("/:id", verifyToken, deleteEvent);

module.exports = router;