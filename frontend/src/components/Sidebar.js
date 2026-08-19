import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role");

  if (role === "admin") {
    return (
      <div className="sidebar">
        <h3>Admin Menu</h3>

        <Link to="/admin">
          🏠 Dashboard
        </Link>

        <Link to="/view-events">
          📅 Events
        </Link>

        <Link to="/view-registrations">
          📋 Registrations
        </Link>

        <Link to="/profile">
          👤 Profile
        </Link>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <h3>Student Menu</h3>

      <Link to="/student">
        🏠 Dashboard
      </Link>

      <Link to="/events">
        📅 Events
      </Link>

      <Link to="/my-events">
        📝 My Registrations
      </Link>

      <Link to="/profile">
        👤 Profile
      </Link>
    </div>
  );
}

export default Sidebar;