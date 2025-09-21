import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Rooms from "./pages/Rooms.jsx";
import Schedules from "./pages/Schedules.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";

// (optional) if you already have real login, you can replace this
const isAuthed = () => true; // dev-only

export default function App() {
  const adminAuthed = () => localStorage.getItem("adminAuth") === "true";

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/dashboard" element={isAuthed() ? <Dashboard /> : <Navigate to="/login" replace />} />
        <Route path="/rooms" element={isAuthed() ? <Rooms /> : <Navigate to="/login" replace />} />
        <Route path="/schedules" element={isAuthed() ? <Schedules /> : <Navigate to="/login" replace />} />

        {/* Admin protected: page itself will ask for password if not authed */}
        <Route path="/admin" element={isAuthed() ? <AdminPanel /> : <Navigate to="/login" replace />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
