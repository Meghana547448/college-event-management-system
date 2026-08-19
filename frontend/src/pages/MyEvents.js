import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  getMyRegistrations,
  cancelRegistration,
  downloadCertificate,
} from "../services/registrationService";

function MyEvents() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  // ======================
  // Fetch Registrations
  // ======================
  const fetchRegistrations = async () => {
    try {
      setLoading(true);

      const data = await getMyRegistrations();

      setRegistrations(
        Array.isArray(data) ? data : []
      );
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load registrations"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // Cancel Registration
  // ======================
  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) return;

    try {
      await cancelRegistration(id);

      alert("Registration Cancelled Successfully");

      await fetchRegistrations();
    } catch (error) {
      console.error("Cancel Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to cancel registration"
      );
    }
  };

  // ======================
  // Download Certificate
  // ======================
  const handleDownload = async (id) => {
    try {
      setDownloadingId(id);

      await downloadCertificate(id);

      alert("Certificate downloaded successfully.");
    } catch (error) {
      console.error("Certificate Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to download certificate"
      );
    } finally {
      setDownloadingId(null);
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
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            <h1
              style={{
                marginBottom: "8px",
                color: "#222",
              }}
            >
              My Registered Events
            </h1>

            <p
              style={{
                color: "#666",
                marginBottom: "30px",
              }}
            >
              View your registrations, attendance status
              and certificates.
            </p>

            {/* Loading */}
            {loading && (
              <div
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "12px",
                  textAlign: "center",
                  boxShadow:
                    "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                <h3>Loading registrations...</h3>
              </div>
            )}

            {/* Empty State */}
            {!loading &&
              registrations.length === 0 && (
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
                  <h2>No Registered Events</h2>

                  <p style={{ color: "#666" }}>
                    You haven't registered for any
                    events yet.
                  </p>
                </div>
              )}

            {/* Registration Cards */}
            {!loading &&
              registrations.map((reg) => (
                <div
                  key={reg._id}
                  style={{
                    background: "white",
                    padding: "28px",
                    marginBottom: "22px",
                    borderRadius: "12px",
                    boxShadow:
                      "0 3px 10px rgba(0,0,0,0.08)",
                  }}
                >
                  {/* Event Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "15px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <h2
                        style={{
                          margin: 0,
                          color: "#1976D2",
                        }}
                      >
                        {reg.event?.eventName ||
                          "Event Not Found"}
                      </h2>

                      <p
                        style={{
                          color: "#666",
                          marginTop: "8px",
                        }}
                      >
                        {reg.event?.description ||
                          "No description available"}
                      </p>
                    </div>

                    <span
                      style={{
                        background:
                          reg.status === "Registered"
                            ? "#e8f5e9"
                            : "#eeeeee",
                        color:
                          reg.status === "Registered"
                            ? "#2e7d32"
                            : "#555",
                        padding: "7px 12px",
                        borderRadius: "20px",
                        fontSize: "14px",
                        fontWeight: "bold",
                      }}
                    >
                      {reg.status}
                    </span>
                  </div>

                  {/* Event Details */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "12px",
                      marginTop: "22px",
                    }}
                  >
                    <div>
                      <strong>Date:</strong>{" "}
                      {reg.event?.date
                        ? new Date(
                            reg.event.date
                          ).toLocaleDateString()
                        : "N/A"}
                    </div>

                    <div>
                      <strong>Time:</strong>{" "}
                      {reg.event?.time || "N/A"}
                    </div>

                    <div>
                      <strong>Venue:</strong>{" "}
                      {reg.event?.venue || "N/A"}
                    </div>

                    <div>
                      <strong>Category:</strong>{" "}
                      {reg.event?.category || "N/A"}
                    </div>

                    <div>
                      <strong>Organizer:</strong>{" "}
                      {reg.event?.organizer || "N/A"}
                    </div>
                  </div>

                  {/* Attendance */}
                  <div
                    style={{
                      marginTop: "22px",
                      padding: "15px",
                      borderRadius: "8px",
                      background: reg.attendance
                        ? "#e8f5e9"
                        : "#fff3e0",
                    }}
                  >
                    <strong>Attendance: </strong>

                    {reg.attendance ? (
                      <span
                        style={{
                          color: "#2e7d32",
                          fontWeight: "bold",
                        }}
                      >
                        ✅ Present
                      </span>
                    ) : (
                      <span
                        style={{
                          color: "#ef6c00",
                          fontWeight: "bold",
                        }}
                      >
                        ⏳ Pending
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      flexWrap: "wrap",
                      marginTop: "22px",
                    }}
                  >
                    {reg.attendance ? (
                      <button
                        onClick={() =>
                          handleDownload(reg._id)
                        }
                        disabled={
                          downloadingId === reg._id
                        }
                        style={{
                          background:
                            downloadingId === reg._id
                              ? "#999"
                              : "#2e7d32",
                          color: "white",
                          border: "none",
                          padding: "11px 20px",
                          borderRadius: "6px",
                          cursor:
                            downloadingId === reg._id
                              ? "not-allowed"
                              : "pointer",
                          fontWeight: "bold",
                        }}
                      >
                        {downloadingId === reg._id
                          ? "Downloading..."
                          : "📄 Download Certificate"}
                      </button>
                    ) : (
                      <button
                        disabled
                        style={{
                          background: "#999",
                          color: "white",
                          border: "none",
                          padding: "11px 20px",
                          borderRadius: "6px",
                          cursor: "not-allowed",
                        }}
                      >
                        Attendance Required
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleCancel(reg._id)
                      }
                      style={{
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        padding: "11px 20px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      Cancel Registration
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default MyEvents;