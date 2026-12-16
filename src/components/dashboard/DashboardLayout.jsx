
import { Outlet } from "react-router-dom";
import DashboardSidebar from "./DashboardSidebar";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  return (
    <div className="user-dashboard-layout">
      <DashboardSidebar />

      <main className="user-dashboard-content">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
