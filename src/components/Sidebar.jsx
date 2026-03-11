import { useState } from "react";
import axios from "./axios";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = async () => {
    try {
      await axios.post("/logout");
    } catch (error) {
      console.log("Logout error");
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <aside className={"app-sidebar" + (isOpen ? "" : " collapsed")}>
      <div className="d-flex align-items-center justify-content-between">
        {isOpen && <h3 className="mb-0">Shristi</h3>}
        <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle sidebar">
          {isOpen ? "⬅" : "➡"}
        </button>
      </div>

      {user && isOpen && (
        <p style={{ marginTop: 10 }}>
          Welcome, {user.name}
        </p>
      )}

      <nav className="menu">
        <p>Dashboard</p>
        <p>Users</p>
        <p>Orders</p>
        <p>Settings</p>
      </nav>

      {user && (
        <button className="btn btn-sm btn-outline-light mt-3" onClick={handleLogout}>
          {isOpen ? "Logout" : "🚪"}
        </button>
      )}
    </aside>
  );
}

export default Sidebar;