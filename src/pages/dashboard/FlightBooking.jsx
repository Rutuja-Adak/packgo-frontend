
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import {
  Plane,
  ArrowLeft,
  CalendarDays,
  Users,
  IndianRupee,
} from "lucide-react";
import "./FlightBooking.css";

const FlightBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { token } = useAuth();

  const flight = location.state?.flight;
  const passengers = Number(location.state?.passengers || 1);

  const [formData, setFormData] = useState({
    passengerName: "",
    passengerEmail: "",
    passengerPhone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!flight) {
    return (
      <div className="flight-booking-empty">
        <h2>Flight information unavailable</h2>
        <p>Please search and select a flight first.</p>
        <Link to="/flights">Search Flights</Link>
      </div>
    );
  }

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN");

  const totalPrice = Number(flight.price) * passengers;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.passengerName.trim() ||
      !formData.passengerEmail.trim() ||
      !formData.passengerPhone.trim()
    ) {
      setError("Please fill in all passenger details.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/flight-bookings",
        {
          flightId: String(flight._id),
          airline: flight.airline,
          flightNumber: flight.flightNumber,
          source: flight.source,
          destination: flight.destination,
          departureTime: flight.departureTime,
          arrivalTime: flight.arrivalTime,
          passengers,
          passengerName: formData.passengerName,
          passengerEmail: formData.passengerEmail,
          passengerPhone: formData.passengerPhone,
          pricePerPerson: flight.price,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/flight-booking-confirmation", {
        state: {
          booking: response.data.booking,
          flight,
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to complete flight booking."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flight-booking-page">
      <div className="flight-booking-container">

        <Link to="#" onClick={() => navigate(-1)} className="flight-booking-back">
          <ArrowLeft size={17} />
          Back to Flight Details
        </Link>

        <div className="flight-booking-heading">
          <span>PACKGO FLIGHTS</span>
          <h1>Complete Your Booking</h1>
          <p>Enter your passenger details to continue.</p>
        </div>

        <div className="flight-booking-layout">

          <form className="flight-booking-form" onSubmit={handleSubmit}>
            <h2>Passenger Information</h2>
            <p className="flight-booking-subtitle">
              Passenger 1 (Primary Contact)
            </p>

            {error && (
              <div className="flight-booking-error">{error}</div>
            )}

            <div className="flight-booking-field">
              <label>Full Name</label>
              <input
                type="text"
                name="passengerName"
                value={formData.passengerName}
                onChange={handleChange}
                placeholder="Enter passenger full name"
                required
              />
            </div>

            <div className="flight-booking-field">
              <label>Email Address</label>
              <input
                type="email"
                name="passengerEmail"
                value={formData.passengerEmail}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="flight-booking-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="passengerPhone"
                value={formData.passengerPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="flight-booking-info">
              Passenger details are collected for this demo booking.
            </div>

            <button
              type="submit"
              className="flight-confirm-booking"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Flight Booking"}
            </button>
          </form>

          <div className="flight-booking-summary">
            <h2>Flight Summary</h2>

            <div className="flight-summary-airline">
              <div className="flight-summary-icon">
                <Plane size={23} />
              </div>

              <div>
                <h3>{flight.airline}</h3>
                <p>{flight.flightNumber}</p>
              </div>
            </div>

            <div className="flight-summary-route">
              <div>
                <span>FROM</span>
                <h3>{flight.source}</h3>
                <p>{formatTime(flight.departureTime)}</p>
              </div>

              <Plane size={21} />

              <div>
                <span>TO</span>
                <h3>{flight.destination}</h3>
                <p>{formatTime(flight.arrivalTime)}</p>
              </div>
            </div>

            <div className="flight-summary-row">
              <span><CalendarDays size={16} /> Date</span>
              <strong>{formatDate(flight.departureTime)}</strong>
            </div>

            <div className="flight-summary-row">
              <span><Users size={16} /> Passengers</span>
              <strong>{passengers}</strong>
            </div>

            <div className="flight-summary-row">
              <span>Price per passenger</span>
              <strong>₹{formatPrice(flight.price)}</strong>
            </div>

            <div className="flight-summary-total">
              <span>Total Amount</span>
              <strong>
                <IndianRupee size={20} />
                {formatPrice(totalPrice)}
              </strong>
            </div>

            <p className="flight-summary-note">
              Demo booking only. No real ticket or payment will be issued.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FlightBooking;
