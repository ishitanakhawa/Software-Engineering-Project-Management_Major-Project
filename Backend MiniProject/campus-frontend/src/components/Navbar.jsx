import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "user";
  const userName = localStorage.getItem("userName") || "Welcome";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const avatarLetter = role.charAt(0).toUpperCase();

  return (
    <div className="sidebar">
      {/* brand */}
      <div className="sidebar-logo">
        <div className="logo-icon">C</div>
        <h2>CampusApp</h2>
      </div>

      {/* user block */}
      <div className="sidebar-user">
        <div className="user-avatar">{avatarLetter}</div>
        <div className="user-info">
          <span className="user-name">{userName}</span>
          <span className="user-role">{role}</span>
        </div>
      </div>

      <span className="nav-section-label">Main Menu</span>

      <nav className="sidebar-links">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">⊞</span> Dashboard
        </NavLink>

        {(role === "admin" || role === "hod" || role === "faculty") && (
          <NavLink to="/students" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <span className="nav-icon">🎓</span> Students
          </NavLink>
        )}

        <NavLink to="/courses" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📚</span> Courses
        </NavLink>

        {(role === "admin" || role === "hod" || role === "faculty") && (
          <NavLink to="/attendance" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <span className="nav-icon">✓</span> Attendance
          </NavLink>
        )}

        <NavLink to="/results" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📊</span> Results
        </NavLink>

        <NavLink to="/assignments" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📝</span> Assignments
        </NavLink>

        <NavLink to="/events" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📅</span> Events
        </NavLink>

        <NavLink to="/notices" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📋</span> Notices
        </NavLink>

        <NavLink to="/leave" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">🗓</span> Leave
        </NavLink>

        <NavLink to="/complaints" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <span className="nav-icon">📣</span> Complaints
        </NavLink>
      </nav>

      {/* logout */}
      <div className="sidebar-bottom">
        <button className="sidebar-bottom-link" onClick={handleLogout}>
          <span className="nav-icon">⏻</span> Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
