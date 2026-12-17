
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`user-dashboard-layout ${sidebarOpen ? "sidebar-open" : ""}`}>
      <header className="mobile-dashboard-header">
        <button
          className="mobile-sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <span>PackGo</span>
      </header>

      <div
        className="dashboard-sidebar-overlay"
        onClick={() => setSidebarOpen(false)}
      />

      <div className="dashboard-sidebar-wrapper">
        <DashboardSidebar onNavigate={() => setSidebarOpen(false)} />
      </div>

      <main className="user-dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
