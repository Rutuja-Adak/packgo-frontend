
import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../../services/api";
import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Plus,
  Trash2,
  Eye,
  LoaderCircle,
  Plane,
  Pencil,
  Compass,
  Hotel,
CloudSun,
ArrowRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./MyTrips.css";



const filters = [
  { label: "All", value: "all" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ongoing", value: "ongoing" },
  { label: "Completed", value: "completed" },
];

function getTripStatus(trip) {
  const savedStatus = String(trip.status || "").toLowerCase();

  if (savedStatus === "cancelled") return "cancelled";
  if (savedStatus === "completed") return "completed";
  if (savedStatus === "ongoing") return "ongoing";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = trip.startDate ? new Date(trip.startDate) : null;
  const endDate = trip.endDate ? new Date(trip.endDate) : null;

  if (startDate && !Number.isNaN(startDate.getTime())) {
    startDate.setHours(0, 0, 0, 0);

    if (startDate > today) return "upcoming";

    if (endDate && !Number.isNaN(endDate.getTime())) {
      endDate.setHours(0, 0, 0, 0);
      if (endDate < today) return "completed";
    }

    return "ongoing";
  }

  return "upcoming";
}

function MyTrips() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = useAuth();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(location.state?.message || "");
  const [deletingId, setDeletingId] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const fetchTrips = async () => {
    if (!token) {
      setTrips([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get("/trips");

      setTrips(response.data.trips || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your trips. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [token]);

  const handleDelete = async (tripId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(tripId);
      setError("");

     await api.delete(`/trips/${tripId}`);

      setTrips((previousTrips) =>
        previousTrips.filter((trip) => trip._id !== tripId)
      );

      setMessage("Trip deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete this trip."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not set";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date not set";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatBudget = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const filteredTrips = trips.filter((trip) => {
    if (activeFilter === "all") return true;
    return getTripStatus(trip) === activeFilter;
  });

  const filterCounts = {
    all: trips.length,
    upcoming: trips.filter(
      (trip) => getTripStatus(trip) === "upcoming"
    ).length,
    ongoing: trips.filter(
      (trip) => getTripStatus(trip) === "ongoing"
    ).length,
    completed: trips.filter(
      (trip) => getTripStatus(trip) === "completed"
    ).length,
  };

  if (loading) {
    return (
      <div className="my-trips-loading">
        <LoaderCircle size={35} className="loading-spin" />
        <p>Preparing your journeys...</p>
      </div>
    );
  }

  return (
    <main className="my-trips-page">
      <div className="my-trips-container">
        {/* PAGE HEADER */}
        <header className="my-trips-header">
          <div className="my-trips-heading">
            <span className="my-trips-eyebrow">
              PERSONAL EXPEDITIONS
            </span>

            <h1>My Journey</h1>

            <p>Your trips, your places, your stories.</p>
          </div>

          <button
            type="button"
            className="add-trip-button"
            onClick={() => navigate("/plan-trip")}
          >
            <Plus size={19} />
            Plan a New Trip
          </button>
        </header>

        {/* NOTIFICATIONS */}
        {message && (
          <div className="trip-success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="trip-error-message">
            <span>{error}</span>
            <button type="button" onClick={fetchTrips}>
              Try Again
            </button>
          </div>
        )}

        {/* JOURNEY FILTERS */}
        <nav className="journey-filters" aria-label="Filter journeys">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              className={`journey-filter ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
              <span>{filterCounts[filter.value]}</span>
            </button>
          ))}
        </nav>

        {/* JOURNEY CONTENT */}
        {filteredTrips.length === 0 ? (
          <section className="no-trips-container">
            <div className="no-trips-icon">
              {trips.length === 0 ? (
                <Plane size={38} />
              ) : (
                <Compass size={38} />
              )}
            </div>

            <h2>
              {trips.length === 0
                ? "Your journey starts here"
                : `No ${activeFilter} journeys`}
            </h2>

            <p>
              {trips.length === 0
                ? "You haven't planned any trips yet. Discover a destination and start creating your next adventure."
                : "There are no trips in this category right now. Try another filter to see your journeys."}
            </p>

            {trips.length === 0 ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate("/plan-trip")}
                  className="empty-plan-button"
                >
                  <Plus size={18} />
                  Plan Your First Trip
                </button>

                <Link
                  to="/explore"
                  className="explore-trips-link"
                >
                  Explore destinations
                </Link>
              </>
            ) : (
              <button
                type="button"
                className="empty-plan-button"
                onClick={() => setActiveFilter("all")}
              >
                View All Journeys
              </button>
            )}
          </section>
        ) : (
          <>
            <div className="journey-results-heading">
              <div>
                <span className="journey-results-eyebrow">
                  YOUR COLLECTION
                </span>
                <h2>
                  {activeFilter === "all"
                    ? "All Journeys"
                    : `${activeFilter.charAt(0).toUpperCase()}${activeFilter.slice(1)} Journeys`}
                </h2>
              </div>

              <span className="journey-results-count">
                {filteredTrips.length}{" "}
                {filteredTrips.length === 1 ? "journey" : "journeys"}
              </span>
            </div>

            <div className="my-trips-grid">
              {filteredTrips.map((trip) => {
                const destination = trip.destination;
                const status = getTripStatus(trip);
                const hotelSearchUrl = destination?.slug
  ? `/hotels?destination=${encodeURIComponent(destination.slug)}`
  : "/hotels";

const flightParams = new URLSearchParams();

flightParams.set(
  "destination",
  destination?.city || destination?.name || ""
);

if (trip.startDate) {
  flightParams.set(
    "departureDate",
    new Date(trip.startDate).toISOString().slice(0, 10)
  );
}

flightParams.set("passengers", String(trip.travelers || 1));

const flightSearchUrl = `/flights?${flightParams.toString()}`;

                return (
                  <article className="my-trip-card" key={trip._id}>
                    {/* DESTINATION IMAGE */}
                    <div className="my-trip-image">
                      {destination?.image ? (
                        <img
                          src={destination.image}
                          alt={destination.name || "Trip destination"}
                        />
                      ) : (
                        <div className="trip-image-placeholder">
                          <MapPin size={35} />
                        </div>
                      )}

                      <span className={`trip-status ${status}`}>
                        {status}
                      </span>

                      <span className="trip-image-location">
                        <MapPin size={13} />
                        {destination?.state || destination?.country || "India"}
                      </span>
                    </div>

                    {/* TRIP INFORMATION */}
                    <div className="my-trip-content">
                      <span className="trip-region">
                        {destination?.region || "YOUR DESTINATION"}
                      </span>

                      <h2>
                        {destination?.name || "Unknown Destination"}
                      </h2>

                      <p className="my-trip-location">
                        <MapPin size={15} />
                        {destination?.city || "Location"},{" "}
                        {destination?.state ||
                          destination?.country ||
                          "India"}
                      </p>

                      <div className="my-trip-details">
                        <div>
                          <CalendarDays size={17} />
                          <span>{formatDate(trip.startDate)}</span>
                        </div>

                        <div>
                          <Users size={17} />
                          <span>
                            {trip.travelers || 1}{" "}
                            {(trip.travelers || 1) === 1
                              ? "Traveller"
                              : "Travellers"}
                          </span>
                        </div>

                        <div>
                          <Wallet size={17} />
                          <span>{formatBudget(trip.budget)}</span>
                        </div>
                      </div>

                      {trip.notes && (
                        <p className="my-trip-notes">
                          {trip.notes}
                        </p>
                      )}
{/* COMPLETE YOUR JOURNEY */}
<div className="complete-journey-section">
  <h3>Complete Your Journey</h3>
  <p>Make the rest of your travel arrangements.</p>

  <div className="journey-booking-actions">
    <Link to={hotelSearchUrl} className="journey-booking-link">
      <Hotel size={18} />
      <span>Find Hotels</span>
      <ArrowRight size={16} />
    </Link>

    <Link to={flightSearchUrl} className="journey-booking-link">
      <Plane size={18} />
      <span>Search Flights</span>
      <ArrowRight size={16} />
    </Link>

    <Link to="/weather" className="journey-booking-link">
      <CloudSun size={18} />
      <span>Check Weather</span>
      <ArrowRight size={16} />
    </Link>
  </div>
</div>
                      {/* TRIP ACTIONS */}
                      <div className="my-trip-actions">
                        {destination?.slug && (
                          <Link
                            to={`/destinations/${destination.slug}`}
                            className="trip-icon-action view-action"
                            data-tooltip="View Destination"
                            aria-label="View Destination"
                          >
                            <Eye size={19} />
                          </Link>
                        )}

                        <button
                          type="button"
                          className="trip-icon-action edit-action"
                          onClick={() =>
                            navigate(`/edit-trip/${trip._id}`)
                          }
                          data-tooltip="Edit Trip"
                          aria-label="Edit Trip"
                        >
                          <Pencil size={19} />
                        </button>

                        <Link
                          to={`/trip-expenses/${trip._id}`}
                          className="trip-icon-action expense-action"
                          data-tooltip="Manage Expenses"
                          aria-label="Manage Expenses"
                        >
                          <Wallet size={19} />
                        </Link>

                        <button
                          type="button"
                          className="trip-icon-action delete-action"
                          onClick={() => handleDelete(trip._id)}
                          disabled={deletingId === trip._id}
                          data-tooltip="Delete Trip"
                          aria-label="Delete Trip"
                        >
                          {deletingId === trip._id ? (
                            <LoaderCircle
                              size={18}
                              className="loading-spin"
                            />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default MyTrips;
