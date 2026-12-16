
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/dashboard/DashboardLayout";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import HowItWorks from "./pages/HowItWorks";
import DestinationDetails from "./pages/DestinationDetails";

import Register from "./pages/Register";
import Login from "./pages/Login";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/dashboard/Dashboard";
import PlanTrip from "./pages/dashboard/PlanTrip";
import MyTrips from "./pages/dashboard/MyTrips";
import EditTrip from "./pages/dashboard/EditTrip";
import TripExpenses from "./pages/dashboard/TripExpenses";
import Weather from "./pages/dashboard/Weather";
import Translator from "./pages/dashboard/Translator";
import Hotels from "./pages/dashboard/Hotels";
import HotelDetails from "./pages/dashboard/HotelDetails";
import HotelBooking from "./pages/dashboard/HotelBooking";
import MyBookings from "./pages/dashboard/MyBookings";
import BookingConfirmation from "./pages/dashboard/BookingConfirmation";
import BookingDetails from "./pages/dashboard/BookingDetails";
import Flights from "./pages/dashboard/Flights";
import FlightResults from "./pages/dashboard/FlightResults";
import FlightDetails from "./pages/dashboard/FlightDetails";
import FlightBooking from "./pages/dashboard/FlightBooking";
import FlightBookingConfirmation from "./pages/dashboard/FlightBookingConfirmation";
import MyFlightBookings from "./pages/dashboard/MyFlightBookings";
import TravelTools from "./pages/dashboard/TravelTools";

function AppContent() {
  const location = useLocation();

  const dashboardPaths = [
    "/dashboard",
    "/plan-trip",
    "/my-trips",
    "/edit-trip",
    "/trip-expenses",
    "/weather",
    "/translator",
    "/hotels",
    "/hotel-details",
    "/hotel-booking",
    "/my-bookings",
    "/flights",
    "/flight-results",
    "/flight-details",
    "/flight-booking",
    "/flight-booking-confirmation",
    "/my-flight-bookings",
    "/booking-confirmation",
    "/booking-details",
    "/travel-tools",
  ];

  const authPaths = [
    "/login",
    "/register",
    "/verify-email",
    "/forgot-password",
    "/reset-password",
  ];

  const isDashboardPage = dashboardPaths.some(
    (path) =>
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
  );

  const isAuthPage = authPaths.includes(location.pathname);
const showAuthNavbar = [
  "/login",
  "/register",
  "/verify-email",
].includes(location.pathname);

const showNavbar = !isDashboardPage && (
  !isAuthPage || showAuthNavbar
);

const showFooter = !isDashboardPage && !isAuthPage;
  const hideNavbarAndFooter = isDashboardPage || isAuthPage;

  return (
    <>
        {showNavbar && (
    <Navbar
      variant={location.pathname === "/" ? "home" : "default"}
    />
  )}

      <Routes>
        {/* PUBLIC PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/destinations/:slug" element={<DestinationDetails />} />

        {/* AUTHENTICATION PAGES */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* PROTECTED PAGES WITH SHARED SIDEBAR */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/plan-trip" element={<PlanTrip />} />
            <Route path="/my-trips" element={<MyTrips />} />
            <Route path="/edit-trip/:id" element={<EditTrip />} />
            <Route path="/trip-expenses/:tripId" element={<TripExpenses />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/translator" element={<Translator />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotel-details/:id" element={<HotelDetails />} />
            <Route path="/hotel-booking/:id" element={<HotelBooking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="/flight-results" element={<FlightResults />} />
            <Route path="/flight-details/:id" element={<FlightDetails />} />
            <Route path="/my-flight-bookings" element={<MyFlightBookings />} />
            <Route path="/booking-confirmation" element={<BookingConfirmation />} />
            <Route path="/booking-details/:id" element={<BookingDetails />} />
            <Route path="/flight-booking" element={<FlightBooking />} />
            <Route
              path="/flight-booking-confirmation"
              element={<FlightBookingConfirmation />}
            />
            <Route path="/travel-tools" element={<TravelTools />} />
          </Route>
        </Route>
      </Routes>

       {showFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
