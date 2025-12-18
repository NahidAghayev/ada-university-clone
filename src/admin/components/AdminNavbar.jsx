import "./../styles/AdminNavbar.css";

export default function AdminNavbar({ toggleSidebar }) {
  return (
    <header className="admin-navbar">
      <i className="fas fa-bars hamburger-icon" onClick={toggleSidebar}></i>
      <h3>Welcome, Admin</h3>
    </header>
  );
}