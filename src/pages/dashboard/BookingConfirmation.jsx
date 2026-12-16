
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  MapPin,
  CalendarDays,
  Users,
  BedDouble,
  IndianRupee,
  ClipboardList,
} from "lucide-react";
import "./BookingConfirmation.css";

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const BookingConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const booking = state?.booking;
  const hotel = state?.hotel;

  if (!booking || !hotel) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <h2>Booking details unavailable</h2>
          <p>Please visit My Bookings to check your reservations.</p>
          <Link to="/my-bookings" className="confirmation-button">
            View My Bookings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-success-icon">
          <CheckCircle size={48} />
        </div>

        <h1>Booking Successful!</h1>
        <p className="confirmation-subtitle">
          Your hotel booking has been submitted successfully.
        </p>

        <div className="confirmation-hotel">
          <img
            src={
              hotel.image ||
              "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85"
            }
            alt={hotel.name}
          />

          <div>
            <h2>{hotel.name}</h2>
            <p>
              <MapPin size={15} />
              {hotel.location}
            </p>
          </div>
        </div>

        <div className="confirmation-details">
          <h3>
            <ClipboardList size={19} />
            Booking Details
          </h3>

          <div className="confirmation-detail-row">
            <span>Booking ID</span>
            <strong>{booking._id || "Not available"}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span><CalendarDays size={16} /> Check-in</span>
            <strong>{formatDate(booking.checkIn)}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span><CalendarDays size={16} /> Check-out</span>
            <strong>{formatDate(booking.checkOut)}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span><Users size={16} /> Guests</span>
            <strong>{booking.guests}</strong>
          </div>

          <div className="confirmation-detail-row">
            <span><BedDouble size={16} /> Rooms</span>
            <strong>{booking.rooms}</strong>
          </div>

          <div className="confirmation-detail-row confirmation-total">
            <span>Total Amount</span>
            <strong>
              <IndianRupee size={17} />
              {Number(booking.totalPrice || 0).toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="confirmation-status">
            Booking Status: <strong>{booking.status || "pending"}</strong>
          </div>
        </div>

        <div className="confirmation-actions">
          <button
            onClick={() => navigate("/my-bookings")}
            className="confirmation-button"
          >
            View My Bookings
          </button>

          <Link to="/hotels" className="confirmation-secondary-button">
            Explore More Hotels
          </Link>
        </div>

        <p className="confirmation-note">
          This is a demo booking. No payment has been collected.
        </p>
      </div>
    </div>
  );
};

export default BookingConfirmation;
