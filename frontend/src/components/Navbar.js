import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // Get logged-in user
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // Logout function
  const handleLogout = () => {
    // Remove authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    alert("Logged out successfully!");

    navigate("/");
  };

  return (
    <nav
      style={{
        height: "70px",
        background: "#1976D2",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ margin: 0 }}>
        College Event Management System
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <h3 style={{ margin: 0 }}>
          Welcome, {user?.name || "User"}
        </h3>

        <button
          onClick={handleLogout}
          style={{
            background: "white",
            color: "#1976D2",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;