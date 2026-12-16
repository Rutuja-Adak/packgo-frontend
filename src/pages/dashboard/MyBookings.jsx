
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Users,
  BedDouble,
  MapPin,
  XCircle,
  ClipboardList,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./MyBookings.css";


const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const MyBookings = () => {
  const { token } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/bookings/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data.bookings || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load your bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchBookings();
    }
  }, [token]);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Booking cancelled successfully!");
await fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to cancel booking.");
    }
  };
  const totalBookings = bookings.length;

const activeBookings = bookings.filter(
  (booking) => booking.status !== "cancelled"
).length;

const cancelledBookings = bookings.filter(
  (booking) => booking.status === "cancelled"
).length;

  if (loading) {
    return <div className="bookings-message">Loading your bookings...</div>;
  }

  return (
    <div className="my-bookings-page">
      <div className="my-bookings-container">
        <div className="my-bookings-heading">
          <span>YOUR TRAVEL RESERVATIONS</span>
          <h1>My Bookings</h1>
          <p>Manage and keep track of your hotel reservations.</p>
          <div className="booking-stats">
  <div className="booking-stat-card">
    <span>Total Bookings</span>
    <h2>{totalBookings}</h2>
  </div>

  <div className="booking-stat-card">
    <span>Active Bookings</span>
    <h2>{activeBookings}</h2>
  </div>

  <div className="booking-stat-card">
    <span>Cancelled Bookings</span>
    <h2>{cancelledBookings}</h2>
  </div>
</div>
        </div>

        {error && <div className="bookings-error">{error}</div>}
        {success && <div className="booking-success-message">{success}</div>}

        {!error && bookings.length === 0 ? (
          <div className="empty-bookings">
            <CalendarDays size={48} />
            <h2>No Bookings Yet</h2>
            <p>Your hotel reservations will appear here.</p>

            <Link to="/hotels" className="explore-hotels-button">
              Explore Hotels
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <div className="my-booking-card" key={booking._id}>
                <div className="my-booking-image">
                  <img
                    src={
                      booking.hotel?.image ||
                      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85"
                    }
                    alt={booking.hotel?.name || "Hotel"}
                  />
                </div>

                <div className="my-booking-content">
                  <div className="my-booking-top">
                    <div>
                      <h2>{booking.hotel?.name || "Hotel unavailable"}</h2>

                      <p className="my-booking-location">
                        <MapPin size={15} />
                        {booking.hotel?.location || "Location unavailable"}
                      </p>
                    </div>

                    <span className={`booking-status ${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="my-booking-id">
                    <ClipboardList size={16} />
                    <span>Booking ID: {booking._id}</span>
                  </div>

                  <div className="my-booking-details">
                    <div>
                      <CalendarDays size={17} />
                      <span>
                        Check-in: {formatDate(booking.checkIn)}
                      </span>
                    </div>

                    <div>
                      <CalendarDays size={17} />
                      <span>
                        Check-out: {formatDate(booking.checkOut)}
                      </span>
                    </div>

                    <div>
                      <Users size={17} />
                      <span>{booking.guests} Guests</span>
                    </div>

                    <div>
                      <BedDouble size={17} />
                      <span>{booking.rooms} Rooms</span>
                    </div>
                  </div>

                  <div className="my-booking-bottom">
                    <div>
                      <span>Total Price</span>
                      <h3>
                        ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
                      </h3>
                    </div>
                    <Link
  to={`/booking-details/${booking._id}`}
  className="view-booking-details-button"
>
  View Details
</Link>

                    {booking.status !== "cancelled" && (
                      <button
                        className="cancel-booking-button"
                        onClick={() => handleCancel(booking._id)}
                      >
                        <XCircle size={16} />
                        Cancel Booking
                      </button>
                    )}
                  </div>

                  <p className="my-booking-created">
                    Booked on: {formatDate(booking.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
