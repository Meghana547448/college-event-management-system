const Event = require("../models/Event");
const Registration = require("../models/Registration");

// ======================
// Create Event
// ======================
const createEvent = async (req, res) => {
  try {
    const {
      eventName,
      description,
      venue,
      date,
      time,
      category,
      maxParticipants,
      organizer,
    } = req.body;

    const newEvent = await Event.create({
      eventName,
      description,
      venue,
      date,
      time,
      category,
      maxParticipants,
      organizer,
    });

    res.status(201).json({
      message: "Event Created Successfully",
      event: newEvent,
    });
  } catch (error) {
    console.error("Create Event Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Get All Events
// ======================
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();

    const eventsWithAvailability = await Promise.all(
      events.map(async (event) => {
        const currentRegistrations =
          await Registration.countDocuments({
            event: event._id,
          });

        const availableSeats = Math.max(
          event.maxParticipants - currentRegistrations,
          0
        );

        return {
          ...event.toObject(),
          currentRegistrations,
          availableSeats,
        };
      })
    );

    res.status(200).json(eventsWithAvailability);
  } catch (error) {
    console.error("Get All Events Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Update Event
// ======================
const updateEvent = async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event Updated Successfully",
      event: updatedEvent,
    });
  } catch (error) {
    console.error("Update Event Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Delete Event
// ======================
const deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;

    // Check if event exists
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    // Delete all registrations belonging to this event
    const deletedRegistrations =
      await Registration.deleteMany({
        event: eventId,
      });

    // Delete the event
    await Event.findByIdAndDelete(eventId);

    res.status(200).json({
      message: "Event Deleted Successfully",
      deletedRegistrations:
        deletedRegistrations.deletedCount,
    });
  } catch (error) {
    console.error("Delete Event Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================
// Export
// ======================
module.exports = {
  createEvent,
  getAllEvents,
  updateEvent,
  deleteEvent,
};