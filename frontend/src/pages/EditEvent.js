import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getEvents, updateEvent } from "../services/eventService";

function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();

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

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    try {
      const events = await getEvents();

      const selectedEvent = events.find((e) => e._id === id);

      if (selectedEvent) {
        setEvent({
          eventName: selectedEvent.eventName,
          description: selectedEvent.description,
          venue: selectedEvent.venue,
          date: selectedEvent.date.split("T")[0],
          time: selectedEvent.time,
          category: selectedEvent.category,
          maxParticipants: selectedEvent.maxParticipants,
          organizer: selectedEvent.organizer,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateEvent(id, event);

      alert("Event Updated Successfully");

      navigate("/view-events");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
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
          <h1>Edit Event</h1>

          <form
            onSubmit={handleSubmit}
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "10px",
              maxWidth: "600px",
            }}
          >
            <input
              type="text"
              name="eventName"
              placeholder="Event Name"
              value={event.eventName}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={event.description}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="text"
              name="venue"
              placeholder="Venue"
              value={event.venue}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="date"
              name="date"
              value={event.date}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="time"
              name="time"
              value={event.time}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={event.category}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="number"
              name="maxParticipants"
              placeholder="Maximum Participants"
              value={event.maxParticipants}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
            />

            <input
              type="text"
              name="organizer"
              placeholder="Organizer"
              value={event.organizer}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", marginBottom: "20px" }}
            />

            <button
              type="submit"
              style={{
                background: "#1976D2",
                color: "white",
                border: "none",
                padding: "12px 20px",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              Update Event
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditEvent;