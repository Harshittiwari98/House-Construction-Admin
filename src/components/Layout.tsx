
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function Layout() {
  return (
    <div className="app-container">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;

