
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import {
  Plane,
  ArrowRight,
  Clock,
  MapPin,
  SlidersHorizontal,
  ArrowUpDown,
} from "lucide-react";
import "./FlightResults.css";

const FlightResults = () => {
  const [searchParams] = useSearchParams();

  const source = searchParams.get("source") || "";
  const destination = searchParams.get("destination") || "";
  const departureDate = searchParams.get("departureDate") || "";
  const passengers = searchParams.get("passengers") || "1";

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stops, setStops] = useState("all");
  const [sort, setSort] = useState("price-low");

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5000/api/flights",
          {
            params: {
              source,
              destination,
              departureDate,
              sort,
              ...(stops !== "all" && { stops }),
            },
          }
        );

        setFlights(response.data.flights || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load flights."
        );
      } finally {
        setLoading(false);
      }
    };

    if (source && destination && departureDate) {
      fetchFlights();
    } else {
      setFlights([]);
      setLoading(false);
      setError("Please provide valid flight search details.");
    }
  }, [source, destination, departureDate, sort, stops]);

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN");

  return (
    <div className="flight-results-page">
      <div className="flight-results-header">
        <div>
          <span className="flight-results-eyebrow">
            <Plane size={15} />
            PACKGO FLIGHTS
          </span>

          <h1>Available Flights</h1>

          <p>
            Find the best flight for your journey.
          </p>
        </div>
      </div>

      <div className="flight-results-container">
        <div className="flight-route-summary">
          <div className="flight-route-city">
            <span>FROM</span>
            <h2>{source}</h2>
          </div>

          <ArrowRight size={23} />

          <div className="flight-route-city">
            <span>TO</span>
            <h2>{destination}</h2>
          </div>

          <div className="flight-route-extra">
            <span>DEPARTURE</span>
            <strong>{formatDate(departureDate)}</strong>
          </div>

          <div className="flight-route-extra">
            <span>PASSENGERS</span>
            <strong>{passengers}</strong>
          </div>
        </div>

        <div className="flight-results-toolbar">
          <div>
            <h2>Flight Results</h2>
            <p>
              {loading
                ? "Searching flights..."
                : `${flights.length} flights found`}
            </p>
          </div>

          <div className="flight-filter-controls">
            <label>
              <SlidersHorizontal size={16} />
              Stops
            </label>

            <select
              value={stops}
              onChange={(e) => setStops(e.target.value)}
            >
              <option value="all">All Stops</option>
              <option value="0">Non-stop</option>
              <option value="1">1 Stop</option>
              <option value="2">2 Stops</option>
            </select>

            <label>
              <ArrowUpDown size={16} />
              Sort
            </label>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="departure">Departure Time</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="flight-results-message">
            Searching available flights...
          </div>
        )}

        {!loading && error && (
          <div className="flight-results-message flight-results-error">
            {error}
          </div>
        )}

        {!loading && !error && flights.length === 0 && (
          <div className="flight-results-message">
            <Plane size={38} />
            <h3>No flights found</h3>
            <p>
              Try another date or a different route.
            </p>
            <Link to="/flights">Search Again</Link>
          </div>
        )}

        {!loading && !error && flights.length > 0 && (
          <div className="flight-cards">
            {flights.map((flight) => (
              <div className="flight-result-card" key={flight._id}>
                <div className="flight-airline">
                  <div className="flight-airline-icon">
                    <Plane size={22} />
                  </div>

                  <div>
                    <h3>{flight.airline}</h3>
                    <span>{flight.flightNumber}</span>
                  </div>
                </div>

                <div className="flight-timing">
                  <div>
                    <h3>{formatTime(flight.departureTime)}</h3>
                    <span>{flight.source}</span>
                  </div>

                  <div className="flight-duration">
                    <span>{flight.duration}</span>
                    <div className="flight-duration-line">
                      <span />
                    </div>
                    <small>
                      {flight.stops === 0
                        ? "Non-stop"
                        : `${flight.stops} Stop(s)`}
                    </small>
                  </div>

                  <div>
                    <h3>{formatTime(flight.arrivalTime)}</h3>
                    <span>{flight.destination}</span>
                  </div>
                </div>

                <div className="flight-price">
                  <span>Starting from</span>
                  <h2>₹{formatPrice(flight.price)}</h2>
                  <small>per passenger</small>

                  <Link
  to={`/flight-details/${flight._id}`}
  state={{ flight, passengers }}
>
  View Details
  <ArrowRight size={15} />
</Link>
                </div>
              </div>
            ))}
          </div>
        )}

        <Link to="/flights" className="flight-back-search">
          <MapPin size={16} />
          Modify Search
        </Link>
      </div>
    </div>
  );
};

export default FlightResults;
