
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Plane,
  ArrowLeft,
  MapPin,
  Clock,
  CalendarDays,
  Users,
  IndianRupee,
  Briefcase,
  CheckCircle,
} from "lucide-react";
import "./FlightDetails.css";

const FlightDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const flight = location.state?.flight;

  if (!flight) {
    return (
      <div className="flight-details-empty">
        <h2>Flight details unavailable</h2>
        <p>Please search for flights again.</p>
        <Link to="/flights">Search Flights</Link>
      </div>
    );
  }

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN");

  return (
    <div className="flight-details-page">
      <div className="flight-details-container">

        <button
          className="flight-back-button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} />
          Back to Results
        </button>

        <div className="flight-details-heading">
          <span>FLIGHT INFORMATION</span>
          <h1>Your Flight Details</h1>
          <p>Review your selected flight information.</p>
        </div>

        <div className="flight-details-card">

          <div className="flight-details-top">
            <div className="flight-airline-info">
              <div className="flight-airline-icon">
                <Plane size={25} />
              </div>

              <div>
                <h2>{flight.airline}</h2>
                <p>Flight {flight.flightNumber}</p>
              </div>
            </div>

            <span className="flight-demo-badge">
              Demo Flight
            </span>
          </div>

          <div className="flight-route-details">

            <div className="flight-route-point">
              <span>DEPARTURE</span>
              <h2>{formatTime(flight.departureTime)}</h2>
              <h3>{flight.source}</h3>
              <p>{formatDate(flight.departureTime)}</p>
            </div>

            <div className="flight-route-middle">
              <span>{flight.duration}</span>
              <div className="flight-route-line">
                <Plane size={20} />
              </div>
              <span>
                {flight.stops === 0
                  ? "Non-stop"
                  : `${flight.stops} Stop`}
              </span>
            </div>

            <div className="flight-route-point flight-arrival">
              <span>ARRIVAL</span>
              <h2>{formatTime(flight.arrivalTime)}</h2>
              <h3>{flight.destination}</h3>
              <p>{formatDate(flight.arrivalTime)}</p>
            </div>

          </div>

          <div className="flight-details-divider"></div>

          <div className="flight-information-grid">

            <div>
              <CalendarDays size={19} />
              <span>Departure Date</span>
              <strong>{formatDate(flight.departureTime)}</strong>
            </div>

            <div>
              <Users size={19} />
              <span>Passengers</span>
              <strong>
                location.state?.passengers || 1
              </strong>
            </div>

            <div>
              <Clock size={19} />
              <span>Flight Duration</span>
              <strong>{flight.duration}</strong>
            </div>

            <div>
              <Briefcase size={19} />
              <span>Available Seats</span>
              <strong>{flight.availableSeats ?? "Demo"}</strong>
            </div>

            <div>
              <MapPin size={19} />
              <span>Stops</span>
              <strong>
                {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop`}
              </strong>
            </div>

            <div>
              <CheckCircle size={19} />
              <span>Flight Status</span>
              <strong>Demo Schedule</strong>
            </div>

          </div>

          <div className="flight-price-section">
            <div>
              <span>Ticket Price</span>
              <h2>
                <IndianRupee size={21} />
                {formatPrice(flight.price)}
              </h2>
              <p>Per passenger</p>
            </div>

            <span className="flight-demo-note">
              <CheckCircle size={16} />
              Sample flight information
            </span>
          </div>

        </div>

        <div className="flight-details-note">
          <strong>Note:</strong> This is a demonstration flight listing.
          Flight schedules, prices and seat availability are sample data.
          No actual flight booking is available.
        </div>

     <div className="flight-details-actions">
  <Link to="/flights" className="flight-search-again">
    Search Another Flight
  </Link>

  <button
    className="book-flight-button"
    onClick={() =>
      navigate("/flight-booking", {
        state: {
  flight,
  passengers: location.state?.passengers || 1,
},
      })
    }
  >
    Book This Flight
  </button>
</div>

      </div>
    </div>
  );
};

export default FlightDetails;
