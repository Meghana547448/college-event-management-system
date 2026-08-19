import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { addEvent } from "../services/eventService";

function AddEvent() {
  const [event, setEvent] = useState({
    eventName: "",
    description: "",
    venue: "",
    date: "",
    time: "",
    category: "",
    maxParticipants: "",
    organizer: "",
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addEvent(event);

      alert("Event Added Successfully!");

      // Clear form
      setEvent({
        eventName: "",
        description: "",
        venue: "",
        date: "",
        time: "",
        category: "",
        maxParticipants: "",
        organizer: "",
      });

    } catch (error) {
      console.error(error);
      alert("Failed to Add Event");
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "30px",
            background: "#f4f6f9",
            minHeight: "100vh",
          }}
        >
          <h1>Add New Event</h1>

          <form
            onSubmit={handleSubmit}
            style={{
              maxWidth: "600px",
              background: "white",
              padding: "25px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <label>Event Name</label>
            <br />
            <input
              type="text"
              name="eventName"
              value={event.eventName}
              onChange={handleChange}
              placeholder="Enter Event Name"
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Description</label>
            <br />
            <textarea
              name="description"
              value={event.description}
              onChange={handleChange}
              placeholder="Enter Description"
              required
              rows="4"
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Venue</label>
            <br />
            <input
              type="text"
              name="venue"
              value={event.venue}
              onChange={handleChange}
              placeholder="Enter Venue"
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Date</label>
            <br />
            <input
              type="date"
              name="date"
              value={event.date}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Time</label>
            <br />
            <input
              type="time"
              name="time"
              value={event.time}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Category</label>
            <br />
            <select
              name="category"
              value={event.category}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px" }}
            >
              <option value="">Select Category</option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
            </select>

            <br /><br />

            <label>Maximum Participants</label>
            <br />
            <input
              type="number"
              name="maxParticipants"
              value={event.maxParticipants}
              onChange={handleChange}
              placeholder="Enter Maximum Participants"
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <label>Organizer</label>
            <br />
            <input
              type="text"
              name="organizer"
              value={event.organizer}
              onChange={handleChange}
              placeholder="Enter Organizer"
              required
              style={{ width: "100%", padding: "10px" }}
            />

            <br /><br />

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                background: "#1976D2",
                color: "white",
                border: "none",
                borderRadius: "5px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Add Event
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddEvent;