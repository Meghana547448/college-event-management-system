import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalStudents: 0,
    totalEvents: 0,
    totalRegistrations: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardStats();
  }, []);

  // ======================
  // Load Dashboard Stats
  // ======================
  const loadDashboardStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      console.log("Dashboard API Response:", response.data);

      setStats({
        totalStudents: response.data.totalStudents || 0,
        totalEvents: response.data.totalEvents || 0,
        totalRegistrations:
          response.data.totalRegistrations || 0,
      });
    } catch (error) {
      console.error(
        "Dashboard Stats Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to load dashboard statistics"
      );
    } finally {
      setLoading(false);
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
          {/* Header */}
          <div style={{ marginBottom: "30px" }}>
            <h1
              style={{
                margin: 0,
                color: "#222",
              }}
            >
              Admin Dashboard
            </h1>

            <p
              style={{
                color: "#666",
                fontSize: "16px",
              }}
            >
              Manage college events, registrations
              and attendance from one place.
            </p>
          </div>

          {/* Statistics Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
              marginBottom: "35px",
            }}
          >
            {/* Total Students */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
                borderLeft: "5px solid #1976D2",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                }}
              >
                Total Students
              </p>

              <h1
                style={{
                  margin: "10px 0",
                  color: "#1976D2",
                }}
              >
                {loading ? "..." : stats.totalStudents}
              </h1>

              <p
                style={{
                  margin: 0,
                  color: "#666",
                }}
              >
                Registered students
              </p>
            </div>

            {/* Total Events */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
                borderLeft: "5px solid #2E7D32",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                }}
              >
                Total Events
              </p>

              <h1
                style={{
                  margin: "10px 0",
                  color: "#2E7D32",
                }}
              >
                {loading ? "..." : stats.totalEvents}
              </h1>

              <p
                style={{
                  margin: 0,
                  color: "#666",
                }}
              >
                Created events
              </p>
            </div>

            {/* Total Registrations */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
                borderLeft: "5px solid #EF6C00",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                }}
              >
                Total Registrations
              </p>

              <h1
                style={{
                  margin: "10px 0",
                  color: "#EF6C00",
                }}
              >
                {loading
                  ? "..."
                  : stats.totalRegistrations}
              </h1>

              <p
                style={{
                  margin: 0,
                  color: "#666",
                }}
              >
                Event registrations
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <h2
            style={{
              marginBottom: "20px",
              color: "#333",
            }}
          >
            Quick Actions
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            <button
              onClick={() => navigate("/add-event")}
              style={{
                background: "white",
                border: "none",
                padding: "25px",
                borderRadius: "12px",
                textAlign: "left",
                cursor: "pointer",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#1976D2",
                  marginTop: 0,
                }}
              >
                ➕ Add Event
              </h3>

              <p style={{ color: "#666" }}>
                Create a new college event.
              </p>
            </button>

            <button
              onClick={() => navigate("/view-events")}
              style={{
                background: "white",
                border: "none",
                padding: "25px",
                borderRadius: "12px",
                textAlign: "left",
                cursor: "pointer",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#2E7D32",
                  marginTop: 0,
                }}
              >
                📅 Manage Events
              </h3>

              <p style={{ color: "#666" }}>
                View, edit and delete events.
              </p>
            </button>

            <button
              onClick={() =>
                navigate("/view-registrations")
              }
              style={{
                background: "white",
                border: "none",
                padding: "25px",
                borderRadius: "12px",
                textAlign: "left",
                cursor: "pointer",
                boxShadow:
                  "0 3px 10px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#EF6C00",
                  marginTop: 0,
                }}
              >
                📋 Registrations
              </h3>

              <p style={{ color: "#666" }}>
                View registrations and attendance.
              </p>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;