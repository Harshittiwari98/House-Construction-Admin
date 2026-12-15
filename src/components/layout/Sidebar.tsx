
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="logo">
        <h2>
          Build<span>Master</span>
        </h2>
        <p>Construction Management</p>
      </div>

      {/* Navigation Menu */}
      <div className="menu">

        {/* Main Menu */}
        <p className="menu-heading">MAIN MENU</p>

        <NavLink to="/" end className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>▦</span> Dashboard
        </NavLink>

        {/* Administration */}
        <p className="menu-heading">ADMINISTRATION</p>

        <NavLink to="/users" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>👥</span> User Management
        </NavLink>

        <NavLink to="/roles" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🔐</span> Role Management
        </NavLink>

        <NavLink to="/permissions" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🔑</span> Permission Management
        </NavLink>

        <NavLink to="/role-permissions" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🔗</span> Role-Permission Assignment
        </NavLink>

        {/* Operations */}
        <p className="menu-heading">OPERATIONS</p>

        <NavLink to="/projects" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>📁</span> Project Management
        </NavLink>

        <NavLink to="/sites" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🏗️</span> Site Management
        </NavLink>

        <NavLink to="/customers" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>👥</span> Customer Management
        </NavLink>

        <NavLink to="/vendors" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🏢</span> Vendor Management
        </NavLink>

        <NavLink to="/workers" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>👷</span> Worker Management
        </NavLink>

        <NavLink to="/materials" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>🧱</span> Material Management
        </NavLink>

        <NavLink to="/payments" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>💳</span> Payment Management
        </NavLink>

        {/* Analysis */}
        <p className="menu-heading">ANALYSIS</p>

        <NavLink to="/reports" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>📊</span> Reports & Analytics
        </NavLink>

        <NavLink to="/activity-logs" className={({ isActive }) =>
          `menu-item ${isActive ? "active" : ""}`
        }>
          <span>📋</span> Activity Logs
        </NavLink>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
