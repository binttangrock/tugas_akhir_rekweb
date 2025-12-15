import axios from "axios";
import { clearAuth, getToken } from "../auth";

export default function Logout() {
  const handleLogout = async () => {
    await axios.post(
      "http://localhost:8000/api/logout",
      {},
      {
        headers: { Authorization: `Bearer ${getToken()}` }
      }
    );

    clearAuth();
    window.location.href = "/login";
  };

  return <button onClick={handleLogout}>Logout</button>;
}
