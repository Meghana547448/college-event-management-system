import { BrowserRouter, Routes, Route } from "react-router-dom";

// ======================
// Authentication Pages
// ======================
import Login from "./pages/Login";
import Register from "./pages/Register";

// ======================
// Student Pages
// ======================
import StudentDashboard from "./pages/StudentDashboard";
import Events from "./pages/Events";
import MyEvents from "./pages/MyEvents";
import Profile from "./pages/Profile";

// ======================
// Admin Pages
// ======================
import AdminDashboard from "./pages/AdminDashboard";
import AddEvent from "./pages/AddEvent";
import ViewEvents from "./pages/ViewEvents";
import EditEvent from "./pages/EditEvent";
import ViewRegistrations from "./pages/ViewRegistrations";

// ======================
// Route Protection
// ======================
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ======================
            Authentication
        ====================== */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ======================
            Student Routes
        ====================== */}

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/events"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Events />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-events"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <MyEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["student", "admin"]}>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ======================
            Admin Routes
        ====================== */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-event"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AddEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-events"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ViewEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-event/:id"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <EditEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-registrations"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ViewRegistrations />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;