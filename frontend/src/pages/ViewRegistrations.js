import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import axios from "axios";

function ViewRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    loadRegistrations();
  }, []);

  // Load all registrations
  const loadRegistrations = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/registrations",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setRegistrations(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load registrations");
    }
  };

  // Mark Attendance
  const markAttendance = async (registrationId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:5000/api/registrations/scan",
        {
          registrationId,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert(response.data.message);

      loadRegistrations();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to mark attendance"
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
          }}
        >
          <h1>All Registrations</h1>

          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "white",
              marginTop: "20px",
            }}
          >
            <thead
              style={{
                background: "#1976D2",
                color: "white",
              }}
            >
              <tr>
                <th>Student</th>
                <th>USN</th>
                <th>Department</th>
                <th>Year</th>
                <th>Event</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Status</th>
                <th>Attendance</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {registrations.length === 0 ? (
                <tr>
                  <td
                    colSpan="10"
                    style={{ textAlign: "center" }}
                  >
                    No Registrations Found
                  </td>
                </tr>
              ) : (
                registrations.map((reg) => (
                  <tr key={reg._id}>
                    <td>{reg.student?.name}</td>
                    <td>{reg.student?.usn}</td>
                    <td>{reg.student?.department}</td>
                    <td>{reg.student?.year}</td>
                    <td>{reg.event?.eventName}</td>
                    <td>{reg.event?.venue}</td>
                    <td>
                      {new Date(
                        reg.event?.date
                      ).toLocaleDateString()}
                    </td>
                    <td>{reg.status}</td>

                    <td>
                      {reg.attendance ? (
                        <span
                          style={{
                            color: "green",
                            fontWeight: "bold",
                          }}
                        >
                          ✅ Present
                        </span>
                      ) : (
                        <span
                          style={{
                            color: "red",
                            fontWeight: "bold",
                          }}
                        >
                          ⏳ Pending
                        </span>
                      )}
                    </td>

                    <td>
                      {reg.attendance ? (
                        <button
                          disabled
                          style={{
                            background: "gray",
                            color: "white",
                            border: "none",
                            padding: "8px 15px",
                            borderRadius: "5px",
                          }}
                        >
                          Marked
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            markAttendance(reg._id)
                          }
                          style={{
                            background: "#28a745",
                            color: "white",
                            border: "none",
                            padding: "8px 15px",
                            borderRadius: "5px",
                            cursor: "pointer",
                          }}
                        >
                          Mark Attendance
                        </button>
                      )}
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ViewRegistrations;