const Registration = require("../models/Registration");
const Event = require("../models/Event");
const QRCode = require("qrcode");

// ======================
// Register Event
// ======================
const registerEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    // ======================
    // Check if Event Exists
    // ======================
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // ======================
    // Check if Event Date Has Passed
    // ======================
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const eventDate = new Date(event.date);
    eventDate.setHours(0, 0, 0, 0);

    if (eventDate < today) {
      return res.status(400).json({
        message: "Registration closed. This event has already passed.",
      });
    }

    // ======================
    // Check if Already Registered
    // ======================
    const existingRegistration = await Registration.findOne({
      student: req.user.id,
      event: eventId,
    });

    if (existingRegistration) {
      return res.status(400).json({
        message: "You have already registered for this event",
      });
    }

    // ======================
    // Check Maximum Participants
    // ======================
    const currentRegistrations = await Registration.countDocuments({
      event: eventId,
    });

    if (currentRegistrations >= event.maxParticipants) {
      return res.status(400).json({
        message: "Event is full. Registration is closed.",
      });
    }

    // ======================
    // Create Registration
    // ======================
    const registration = await Registration.create({
      student: req.user.id,
      event: eventId,
    });

    // ======================
    // Generate QR Code
    // ======================
    const qrData = JSON.stringify({
      registrationId: registration._id,
      studentId: req.user.id,
      eventId: eventId,
    });

    const qrCode = await QRCode.toDataURL(qrData);

    registration.qrCode = qrCode;

    await registration.save();

    // ======================
    // Success Response
    // ======================
    res.status(201).json({
      message: "Event Registered Successfully",
      registration,
    });

  } catch (error) {
    console.error("Register Event Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Get My Registrations
// ======================
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      student: req.user.id,
    }).populate("event");

    res.status(200).json(registrations);

  } catch (error) {
    console.error("Get My Registrations Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Cancel Registration
// ======================
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    // Check ownership
    if (registration.student.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await Registration.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Registration Cancelled Successfully",
    });

  } catch (error) {
    console.error("Cancel Registration Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Get All Registrations (Admin)
// ======================
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("student", "name usn department year")
      .populate("event", "eventName venue date");

    res.status(200).json(registrations);

  } catch (error) {
    console.error("Get All Registrations Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Mark Attendance
// ======================
const scanAttendance = async (req, res) => {
  try {
    const { registrationId } = req.body;

    // Check registration ID
    if (!registrationId) {
      return res.status(400).json({
        message: "Registration ID is required",
      });
    }

    const registration = await Registration.findById(registrationId);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    // Check if attendance is already marked
    if (registration.attendance) {
      return res.status(400).json({
        message: "Attendance already marked",
      });
    }

    // Mark attendance
    registration.attendance = true;

    await registration.save();

    res.status(200).json({
      message: "Attendance Marked Successfully",
      registration,
    });

  } catch (error) {
    console.error("Mark Attendance Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Export
// ======================
module.exports = {
  registerEvent,
  getMyRegistrations,
  cancelRegistration,
  getAllRegistrations,
  scanAttendance,
};