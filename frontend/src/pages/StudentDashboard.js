import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function StudentDashboard() {
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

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
          {/* Welcome Section */}
          <div
            style={{
              background:
                "linear-gradient(135deg, #1976D2, #42A5F5)",
              color: "white",
              padding: "30px",
              borderRadius: "12px",
              marginBottom: "30px",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            <h1
              style={{
                margin: "0 0 10px 0",
                fontSize: "30px",
              }}
            >
              Welcome, {user?.name || "Student"}! 👋
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: "17px",
              }}
            >
              Welcome to the College Event Management
              System.
            </p>
          </div>

          {/* Student Information */}
          <h2
            style={{
              marginBottom: "20px",
              color: "#333",
            }}
          >
            Student Information
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              marginBottom: "30px",
            }}
          >
            {/* Department */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                  fontSize: "14px",
                }}
              >
                Department
              </p>

              <h2
                style={{
                  margin: "10px 0 0",
                  color: "#1976D2",
                }}
              >
                {user?.department || "N/A"}
              </h2>
            </div>

            {/* Year */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                  fontSize: "14px",
                }}
              >
                Year
              </p>

              <h2
                style={{
                  margin: "10px 0 0",
                  color: "#1976D2",
                }}
              >
                {user?.year || "N/A"}
              </h2>
            </div>

            {/* Role */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#777",
                  fontSize: "14px",
                }}
              >
                Role
              </p>

              <h2
                style={{
                  margin: "10px 0 0",
                  color: "#2E7D32",
                  textTransform: "capitalize",
                }}
              >
                {user?.role || "Student"}
              </h2>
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
            <a
              href="/events"
              style={{
                textDecoration: "none",
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
                color: "#1976D2",
              }}
            >
              <h3>📅 Browse Events</h3>
              <p style={{ color: "#666" }}>
                View upcoming college events and
                register.
              </p>
            </a>

            <a
              href="/my-events"
              style={{
                textDecoration: "none",
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
                color: "#1976D2",
              }}
            >
              <h3>📝 My Registrations</h3>
              <p style={{ color: "#666" }}>
                View your registered events and
                certificates.
              </p>
            </a>

            <a
              href="/profile"
              style={{
                textDecoration: "none",
                background: "white",
                padding: "25px",
                borderRadius: "10px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.1)",
                color: "#1976D2",
              }}
            >
              <h3>👤 My Profile</h3>
              <p style={{ color: "#666" }}>
                View and update your profile details.
              </p>
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}

export default StudentDashboard;