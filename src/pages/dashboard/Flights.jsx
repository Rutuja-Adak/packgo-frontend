
import { useState,useEffect } from "react";
import { useNavigate , useSearchParams } from "react-router-dom";
import {
  Plane,
  Search,
  CalendarDays,
  Users,
  ArrowLeftRight,
} from "lucide-react";
import "./Flights.css";

const Flights = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

useEffect(() => {
  setFormData((prev) => ({
    ...prev,
    destination: searchParams.get("destination") || "",
    departureDate: searchParams.get("departureDate") || "",
    passengers: Number(searchParams.get("passengers")) || 1,
  }));
}, [searchParams]);

  const [formData, setFormData] = useState({
    source: "",
    destination: "",
    departureDate: "",
    passengers: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const swapLocations = () => {
    setFormData((prev) => ({
      ...prev,
      source: prev.destination,
      destination: prev.source,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!formData.source.trim() || !formData.destination.trim()) {
      alert("Please enter both source and destination.");
      return;
    }

    if (
      formData.source.trim().toLowerCase() ===
      formData.destination.trim().toLowerCase()
    ) {
      alert("Source and destination cannot be the same.");
      return;
    }

    if (!formData.departureDate) {
      alert("Please select a departure date.");
      return;
    }

    navigate(
      `/flight-results?source=${encodeURIComponent(
        formData.source.trim()
      )}&destination=${encodeURIComponent(
        formData.destination.trim()
      )}&departureDate=${formData.departureDate}&passengers=${formData.passengers}`
    );
  };

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <div className="flights-page">
      <section className="flights-hero">
        <div className="flights-hero-content">
          <span className="flights-eyebrow">
            <Plane size={16} />
            EXPLORE THE WORLD
          </span>

          <h1>Find Your Perfect Flight</h1>

          <p>
            Search flights, compare prices and plan your next journey
            with PackGo.
          </p>
        </div>
      </section>

      <div className="flight-search-container">
        <form className="flight-search-card" onSubmit={handleSearch}>
          <h2>Search Flights</h2>

          <p className="flight-search-subtitle">
            Find the best flights for your next adventure.
          </p>

          <div className="flight-search-grid">
            <div className="flight-input-group">
              <label>From</label>

              <div className="flight-input-wrapper">
                <Plane size={18} />

                <input
                  type="text"
                  name="source"
                  placeholder="Departure city"
                  value={formData.source}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button
              type="button"
              className="flight-swap-button"
              onClick={swapLocations}
              title="Swap locations"
            >
              <ArrowLeftRight size={19} />
            </button>

            <div className="flight-input-group">
              <label>To</label>

              <div className="flight-input-wrapper">
                <Plane size={18} />

                <input
                  type="text"
                  name="destination"
                  placeholder="Arrival city"
                  value={formData.destination}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flight-input-group">
              <label>Departure Date</label>

              <div className="flight-input-wrapper">
                <CalendarDays size={18} />

                <input
                  type="date"
                  name="departureDate"
                  min={today}
                  value={formData.departureDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flight-input-group">
              <label>Passengers</label>

              <div className="flight-input-wrapper">
                <Users size={18} />

                <select
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Passenger" : "Passengers"}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="flight-search-button">
            <Search size={18} />
            Search Flights
          </button>
        </form>
      </div>
    </div>
  );
};

export default Flights;
