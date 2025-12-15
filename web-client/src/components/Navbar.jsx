import { Link, useNavigate } from "react-router-dom";
import { logoutServer } from "../auth";
import { useState } from "react";
import "../style/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logoutServer();
      navigate("/login");
    } catch (err) {
      console.error("Logout gagal:", err);
      navigate("/login");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <nav className="app-navbar">
      <h1 className="navbar-title">OutdoorCamp Admin</h1>

      <div className="navbar-links">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/alat" className="nav-link">Alat</Link>

        <button
          onClick={handleLogout}
          className="btn-logout"
          disabled={isLoggingOut}
        >
          {isLoggingOut ? "Logging Out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
}
