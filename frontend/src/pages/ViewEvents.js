import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getEvents, deleteEvent } from "../services/eventService";

function ViewEvents() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, []);

  // ======================
  // Load All Events
  // ======================
  const loadEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "Failed to load events"
      );
    }
  };

  // ======================
  // Delete Event
  // ======================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?\n\nAll registrations for this event may become invalid."
    );

    if (!confirmDelete) return;

    try {
      await deleteEvent(id);

      alert("Event Deleted Successfully");

      loadEvents();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Delete Failed"
      );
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
            overflowX: "auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h1>All Events</h1>

            <button
              onClick={() => navigate("/add-event")}
              style={{
                background: "#1976D2",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "15px",
              }}
            >
              + Add Event
            </button>
          </div>

          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              minWidth: "1200px",
              borderCollapse: "collapse",
              background: "white",
            }}
          >
            <thead
              style={{
                background: "#1976D2",
                color: "white",
              }}
            >
              <tr>
                <th>Event</th>
                <th>Description</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Time</th>
                <th>Category</th>
                <th>Participants</th>
                <th>Available Seats</th>
                <th>Status</th>
                <th>Organizer</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {events.length === 0 ? (
                <tr>
                  <td
                    colSpan="11"
                    style={{
                      textAlign: "center",
                      padding: "20px",
                    }}
                  >
                    No Events Found
                  </td>
                </tr>
              ) : (
                events.map((event) => {
                  const availableSeats =
                    event.availableSeats ??
                    Math.max(
                      (event.maxParticipants || 0) -
                        (event.currentRegistrations || 0),
                      0
                    );

                  const eventDate = new Date(event.date);
                  const today = new Date();

                  today.setHours(0, 0, 0, 0);
                  eventDate.setHours(0, 0, 0, 0);

                  const eventEnded = eventDate < today;
                  const eventFull = availableSeats <= 0;

                  let status = "Open";
                  let statusColor = "green";

                  if (eventEnded) {
                    status = "Ended";
                    statusColor = "#777";
                  } else if (eventFull) {
                    status = "Full";
                    statusColor = "red";
                  }

                  return (
                    <tr key={event._id}>
                      <td>
                        <strong>{event.eventName}</strong>
                      </td>

                      <td>
                        {event.description}
                      </td>

                      <td>{event.venue}</td>

                      <td>
                        {new Date(
                          event.date
                        ).toLocaleDateString()}
                      </td>

                      <td>{event.time}</td>

                      <td>{event.category}</td>

                      <td>
                        {event.currentRegistrations ?? 0} /{" "}
                        {event.maxParticipants}
                      </td>

                      <td>
                        {availableSeats}
                      </td>

                      <td>
                        <span
                          style={{
                            color: statusColor,
                            fontWeight: "bold",
                          }}
                        >
                          {status}
                        </span>
                      </td>

                      <td>{event.organizer}</td>

                      <td>
                        <button
                          onClick={() =>
                            navigate(
                              `/edit-event/${event._id}`
                            )
                          }
                          style={{
                            background: "#28a745",
                            color: "white",
                            border: "none",
                            padding: "8px 12px",
                            marginRight: "8px",
                            cursor: "pointer",
                            borderRadius: "5px",
                          }}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(event._id)
                          }
                          style={{
                            background: "#dc3545",
                            color: "white",
                            border: "none",
                            padding: "8px 12px",
                            cursor: "pointer",
                            borderRadius: "5px",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ViewEvents;