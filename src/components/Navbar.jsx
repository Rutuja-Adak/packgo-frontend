
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  UserRound,
  ChevronDown,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = ({ variant = "default" }) => {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const userInitial =
  user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

 useEffect(() => {
  setDropdownOpen(false);
  setMobileMenuOpen(false);
}, [location.pathname]);

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate("/");
  };

  return (
    <nav
      className={`navbar ${
        variant === "home" && !scrolled
          ? "home-navbar"
          : "inner-navbar"
      } ${scrolled ? "scrolled" : ""}`}
    >
      {/* LOGO */}
      <Link to="/" className="navbar-brand">
        <span className="brand-name">PackGo</span>
        <span className="brand-divider"></span>
        <span className="brand-tagline">DISCOVERY</span>
      </Link>

      {/* NAVIGATION */}
     <div className={`nav-links ${mobileMenuOpen ? "nav-links-open" : ""}`}>
        <Link to="/explore">EXPLORE</Link>

        {isAuthenticated ? (
          <>
            <Link to="/my-trips">MY JOURNEY</Link>
            <Link to="/travel-tools">TRAVEL TOOLS</Link>
          </>
        ) : (
          <Link to="/how-it-works">HOW IT WORKS</Link>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-actions">
        {isAuthenticated ? (
          <div className="profile-dropdown-wrapper" ref={dropdownRef}>
            <button
  type="button"
  className={`profile-trigger ${
    dropdownOpen ? "profile-trigger-active" : ""
  }`}
  onClick={() => setDropdownOpen((prev) => !prev)}
  aria-expanded={dropdownOpen}
  aria-haspopup="true"
>
  <span className="profile-avatar">
    {userInitial}
  </span>
</button>

            {dropdownOpen && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-header">
                  <strong>{user?.name || "PackGo User"}</strong>
                  <span>{user?.email || ""}</span>
                </div>

                <div className="profile-dropdown-links">
                  <Link
                    to="/dashboard"
                    className="profile-dropdown-link"
                  >
                    <Settings size={17} />
                    <span>Profile & Settings</span>
                  </Link>
                </div>

                <button
                  type="button"
                  className="profile-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="nav-auth-buttons">
            

            <Link to="/register" className="get-started">
              GET STARTED
            </Link>
          </div>
        )}
      
      </div>
    <button
  type="button"
  className="mobile-menu-toggle"
  onClick={() => setMobileMenuOpen((prev) => !prev)}
  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
  aria-expanded={mobileMenuOpen}
>
  {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
</button>
    </nav>
  );
};

export default Navbar;
