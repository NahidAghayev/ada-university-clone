import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./../styles/Sidebar.css";

export default function AdminSidebar({ isSidebarOpen, toggleSidebar }) {
  const { user, logout } = useAuth();

  return (
    <aside className={`admin-sidebar ${isSidebarOpen ? "is-open" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">Admin Panel</div>
        <i
          className="fas fa-times close-sidebar-icon"
          onClick={toggleSidebar}
        ></i>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to="/admin" end onClick={toggleSidebar}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/news" onClick={toggleSidebar}>
              Manage News
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/events" onClick={toggleSidebar}>
              Manage Events
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="sidebar-footer">
        {user && <div className="user-email">{user.email}</div>}
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </aside>
  );
}
