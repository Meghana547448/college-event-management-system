import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import axios from "axios";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registeringId, setRegisteringId] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  // ======================
  // Fetch Events
  // ======================
  const fetchEvents = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/events"
      );

      setEvents(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (error) {
      console.error("Events Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load events"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // Check Past Event
  // ======================
  const hasEventEnded = (eventDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const date = new Date(eventDate);
    date.setHours(0, 0, 0, 0);

    return date < today;
  };

  // ======================
  // Register Event
  // ======================
  const registerEvent = async (eventId) => {
    try {
      setRegisteringId(eventId);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/registrations/register",
        { eventId },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert(response.data.message);

      await fetchEvents();
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setRegisteringId(null);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
      }}
    >
      <Navbar />

      <div
        style={{
          display: "flex",
          minHeight: "calc(100vh - 70px)",
        }}
      >
        <Sidebar />

        <main
          style={{
            flex: 1,
            padding: "35px",
          }}
        >
          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
            <h1
              style={{
                marginBottom: "8px",
                color: "#222",
              }}
            >
              Available Events
            </h1>

            <p
              style={{
                color: "#666",
                marginBottom: "30px",
              }}
            >
              Explore upcoming college events and
              register for the ones you are interested in.
            </p>

            {/* Loading */}
            {loading && (
              <div
                style={{
                  background: "white",
                  padding: "35px",
                  borderRadius: "12px",
                  textAlign: "center",
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                <h3>Loading events...</h3>
              </div>
            )}

            {/* Empty State */}
            {!loading && events.length === 0 && (
              <div
                style={{
                  background: "white",
                  padding: "40px",
                  borderRadius: "12px",
                  textAlign: "center",
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                <h2>No Events Available</h2>

                <p style={{ color: "#666" }}>
                  There are currently no events available
                  for registration.
                </p>
              </div>
            )}

            {/* Event Cards */}
            {!loading && events.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "22px",
                }}
              >
                {events.map((event) => {
                  const isFull =
                    event.availableSeats <= 0;

                  const eventEnded =
                    hasEventEnded(event.date);

                  const isRegistering =
                    registeringId === event._id;

                  let statusText = `Available Seats: ${event.availableSeats}`;
                  let statusColor = "#2e7d32";
                  let statusBackground = "#e8f5e9";

                  if (eventEnded) {
                    statusText = "Event has ended";
                    statusColor = "#616161";
                    statusBackground = "#eeeeee";
                  } else if (isFull) {
                    statusText = "Event is Full";
                    statusColor = "#c62828";
                    statusBackground = "#ffebee";
                  }

                  return (
                    <div
                      key={event._id}
                      style={{
                        background: "white",
                        padding: "25px",
                        borderRadius: "12px",
                        boxShadow:
                          "0 3px 10px rgba(0,0,0,0.08)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {/* Event Header */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems: "flex-start",
                          gap: "10px",
                        }}
                      >
                        <h2
                          style={{
                            margin: 0,
                            color: "#1976D2",
                          }}
                        >
                          {event.eventName}
                        </h2>

                        <span
                          style={{
                            background: "#e3f2fd",
                            color: "#1565c0",
                            padding: "6px 10px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {event.category}
                        </span>
                      </div>

                      <p
                        style={{
                          color: "#666",
                          lineHeight: "1.5",
                          marginTop: "15px",
                        }}
                      >
                        {event.description}
                      </p>

                      {/* Event Details */}
                      <div
                        style={{
                          marginTop: "8px",
                          lineHeight: "1.9",
                        }}
                      >
                        <div>
                          <strong>Date:</strong>{" "}
                          {new Date(
                            event.date
                          ).toLocaleDateString()}
                        </div>

                        <div>
                          <strong>Time:</strong>{" "}
                          {event.time}
                        </div>

                        <div>
                          <strong>Venue:</strong>{" "}
                          {event.venue}
                        </div>

                        <div>
                          <strong>Organizer:</strong>{" "}
                          {event.organizer}
                        </div>

                        <div>
                          <strong>
                            Maximum Participants:
                          </strong>{" "}
                          {event.maxParticipants}
                        </div>
                      </div>

                      {/* Availability */}
                      <div
                        style={{
                          marginTop: "18px",
                          padding: "12px",
                          borderRadius: "8px",
                          background:
                            statusBackground,
                          color: statusColor,
                          fontWeight: "bold",
                        }}
                      >
                        {statusText}
                      </div>

                      {/* Register Button */}
                      <button
                        onClick={() =>
                          registerEvent(event._id)
                        }
                        disabled={
                          isFull ||
                          eventEnded ||
                          isRegistering
                        }
                        style={{
                          marginTop: "20px",
                          width: "100%",
                          background:
                            isFull || eventEnded
                              ? "#999"
                              : "#1976D2",
                          color: "white",
                          border: "none",
                          padding: "12px",
                          borderRadius: "6px",
                          cursor:
                            isFull ||
                            eventEnded ||
                            isRegistering
                              ? "not-allowed"
                              : "pointer",
                          fontWeight: "bold",
                          fontSize: "15px",
                        }}
                      >
                        {isRegistering
                          ? "Registering..."
                          : eventEnded
                          ? "Event Ended"
                          : isFull
                          ? "Registration Closed"
                          : "Register"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Events;