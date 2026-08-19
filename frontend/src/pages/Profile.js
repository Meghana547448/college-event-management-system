import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  getProfile,
  updateProfile,
} from "../services/profileService";

function Profile() {
  const [user, setUser] = useState({
    name: "",
    usn: "",
    email: "",
    department: "",
    year: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  // ======================
  // Load Profile
  // ======================
  const loadProfile = async () => {
    try {
      setLoading(true);

      const data = await getProfile();

      setUser({
        name: data.name || "",
        usn: data.usn || "",
        email: data.email || "",
        department: data.department || "",
        year: data.year || "",
      });
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to load profile"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // Handle Input Change
  // ======================
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // ======================
  // Update Profile
  // ======================
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setUpdating(true);

      const response = await updateProfile(user);

      alert(
        response.message ||
          "Profile Updated Successfully"
      );

      await loadProfile();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Profile Update Failed"
      );
    } finally {
      setUpdating(false);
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
              maxWidth: "850px",
              margin: "0 auto",
            }}
          >
            <h1
              style={{
                marginBottom: "8px",
                color: "#222",
              }}
            >
              My Profile
            </h1>

            <p
              style={{
                color: "#666",
                marginBottom: "30px",
              }}
            >
              View and update your personal and
              academic information.
            </p>

            {loading ? (
              <div
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "12px",
                  textAlign: "center",
                }}
              >
                <h3>Loading profile...</h3>
              </div>
            ) : (
              <form
                onSubmit={handleUpdate}
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "12px",
                  boxShadow:
                    "0 3px 12px rgba(0,0,0,0.1)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "20px",
                  }}
                >
                  {/* Name */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={user.name}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* USN */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      USN
                    </label>

                    <input
                      type="text"
                      name="usn"
                      value={user.usn}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Department */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      Department
                    </label>

                    <input
                      type="text"
                      name="department"
                      value={user.department}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      Year
                    </label>

                    <input
                      type="number"
                      name="year"
                      value={user.year}
                      onChange={handleChange}
                      min="1"
                      max="4"
                      required
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #ccc",
                        borderRadius: "6px",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  style={{
                    marginTop: "30px",
                    background: updating
                      ? "#999"
                      : "#1976D2",
                    color: "white",
                    border: "none",
                    padding: "12px 25px",
                    borderRadius: "6px",
                    cursor: updating
                      ? "not-allowed"
                      : "pointer",
                    fontSize: "15px",
                    fontWeight: "bold",
                  }}
                >
                  {updating
                    ? "Updating..."
                    : "Update Profile"}
                </button>
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Profile;