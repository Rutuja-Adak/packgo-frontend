
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  CalendarCheck,
  Plane,
  PlusCircle,
  Search,
  Hotel,
  CloudSun,
  Languages,
  Wallet,
  LogOut,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import "./DashboardLayout.css";

const DashboardSidebar = ({ onNavigate }) => {
  const { user, logout } = useAuth();

  const mainLinks = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Journey", path: "/my-trips", icon: Map },
    { name: "My Hotel Bookings", path: "/my-bookings", icon: CalendarCheck },
    {
      name: "My Flight Bookings",
      path: "/my-flight-bookings",
      icon: Plane,
    },
  ];

  const toolLinks = [
    { name: "Plan a Trip", path: "/plan-trip", icon: PlusCircle },
    { name: "Search Flights", path: "/flights", icon: Search },
    { name: "Hotels", path: "/hotels", icon: Hotel },
    { name: "Weather", path: "/weather", icon: CloudSun },
    { name: "Translator", path: "/translator", icon: Languages },
    { name: "Expense Manager", path: "/my-trips", icon: Wallet },
  ];

  return (
    <aside className="user-dashboard-sidebar">
      <NavLink to="/dashboard" className="dashboard-brand">
        <span className="dashboard-brand-icon">
          <Compass size={23} />
        </span>
        <span>PackGo</span>
      </NavLink>
<Link
  to="/explore"
  className="sidebar-explore-link"
  onClick={onNavigate}
>
  <Compass size={18} />
  <span>Explore Destinations</span>
  <ArrowUpRight size={16} />
</Link>
      <div className="dashboard-sidebar-section">
        <p className="dashboard-sidebar-heading">MENU</p>

        {mainLinks.map((link) => {
         
          const Icon = link.icon;

          return (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/dashboard"}
               onClick={onNavigate}
              className={({ isActive }) =>
                `dashboard-sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="dashboard-sidebar-section">
        <p className="dashboard-sidebar-heading">TRAVEL TOOLS</p>

        {toolLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.name}
              to={link.path}
              end={false}
              onClick={onNavigate}
              className={({ isActive }) =>
                `dashboard-sidebar-link ${
                  isActive && link.path !== "/my-trips" ? "active" : ""
                }`
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="dashboard-sidebar-profile">
        <div className="dashboard-profile-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <div className="dashboard-profile-info">
          <strong>{user?.name || "Traveler"}</strong>
          <span>{user?.email || "PackGo Member"}</span>
        </div>

        <button
          type="button"
          className="dashboard-logout-button"
          onClick={logout}
          title="Logout"
        >
          <LogOut size={19} />
        </button>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
