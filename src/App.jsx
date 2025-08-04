/* === App.jsx === */
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddEvent from "./pages/AddEvent";
import EditEvent from "./pages/EditEvent"; // Import new edit event page
import Help from "./pages/Help";
import { useAppContext } from "./context/AppContext";

// Main application component that handles routing
function App() {
  const { user } = useAppContext();

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Prevent logged-in users from accessing login/register */}
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/add-event"
          element={user ? <AddEvent /> : <Navigate to="/login" />}
        />
        <Route
          path="/edit-event/:id"
          element={user ? <EditEvent /> : <Navigate to="/login" />}
        />

        {/* Public route */}
        <Route path="/help" element={<Help />} />

        {/* Catch-all 404 */}
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
