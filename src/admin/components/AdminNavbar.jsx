import "./../styles/AdminNavbar.css";
import useTheme from "../../hooks/useTheme";

export default function AdminNavbar({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="admin-navbar">
      <i className="fas fa-bars hamburger-icon" onClick={toggleSidebar}></i>
      <h3>Welcome, Admin</h3>
      <div style={{ marginLeft: "15px" }}>
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "dark"}
            onChange={toggleTheme}
          />
          <span className="slider" />
        </label>
      </div>
    </header>
  );
}
