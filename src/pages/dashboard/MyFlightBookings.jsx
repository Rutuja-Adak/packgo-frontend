
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Plane,
  CalendarDays,
  Users,
  MapPin,
  XCircle,
  LoaderCircle,
} from "lucide-react";
import "./MyFlightBookings.css";

const MyFlightBookings = () => {
  const { token } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/flight-bookings/my-bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(response.data.bookings || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your flight bookings."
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
      "Are you sure you want to cancel this flight booking?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(bookingId);

      await axios.put(
        `http://localhost:5000/api/flight-bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchBookings();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to cancel this booking."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="my-flight-loading">
        <LoaderCircle className="loading-spinner" size={30} />
        <p>Loading your flight bookings...</p>
      </div>
    );
  }

  return (
    <div className="my-flight-bookings-page">
      <div className="my-flight-header">
        <div>
          <span className="my-flight-subtitle">YOUR JOURNEYS</span>
          <h1>My Flight Bookings</h1>
          <p>View and manage all your flight reservations.</p>
        </div>

        <Link to="/flights" className="my-flight-search-button">
          <Plane size={17} />
          Search Flights
        </Link>
      </div>

      {error && <div className="my-flight-error">{error}</div>}

      {!error && bookings.length === 0 ? (
        <div className="my-flight-empty">
          <Plane size={45} />
          <h2>No Flight Bookings Yet</h2>
          <p>Your booked flights will appear here.</p>
          <Link to="/flights">Explore Flights</Link>
        </div>
      ) : (
        <div className="my-flight-booking-list">
          {bookings.map((booking) => (
            <div className="my-flight-card" key={booking._id}>
              <div className="my-flight-card-header">
                <div className="my-flight-airline">
                  <Plane size={21} />
                  <div>
                    <h3>{booking.airline}</h3>
                    <span>{booking.flightNumber}</span>
                  </div>
                </div>

                <span
                  className={`my-flight-status ${
                    booking.status === "cancelled"
                      ? "cancelled"
                      : "confirmed"
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="my-flight-route">
                <div>
                  <span>FROM</span>
                  <h2>{booking.source}</h2>
                </div>

                <div className="my-flight-route-icon">
                  <Plane size={22} />
                </div>

                <div>
                  <span>TO</span>
                  <h2>{booking.destination}</h2>
                </div>
              </div>

              <div className="my-flight-info">
                <div>
                  <CalendarDays size={17} />
                  <span>
                    {formatDate(booking.departureTime)}
                  </span>
                </div>

                <div>
                  <Users size={17} />
                  <span>{booking.passengers} Passenger(s)</span>
                </div>

                <div>
                  <MapPin size={17} />
                  <span>{booking.passengerName}</span>
                </div>
              </div>

              <div className="my-flight-card-footer">
                <div>
                  <span>Total Amount</span>
                  <h3>
                    ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                  </h3>
                </div>

                {booking.status !== "cancelled" && (
                  <button
                    className="my-flight-cancel-button"
                    onClick={() => handleCancel(booking._id)}
                    disabled={cancellingId === booking._id}
                  >
                    <XCircle size={16} />
                    {cancellingId === booking._id
                      ? "Cancelling..."
                      : "Cancel Booking"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyFlightBookings;
