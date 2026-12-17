
import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  Wifi,
  ArrowRight,
  Hotel as HotelIcon,

} from "lucide-react";
import "./Hotels.css";



const hotelImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85",
];

const getHotelImage = (hotel) => {
  if (hotel.image) return hotel.image;

  const index = parseInt(hotel._id.slice(-2), 16) % hotelImages.length;
  return hotelImages[index];
};

const Hotels = () => {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [destination, setDestination] = useState("");
  const [search, setSearch] = useState("");
  const [selectedDestinationName, setSelectedDestinationName] =
    useState("");

  const fetchDestinations = async () => {
    try {
     const response = await api.get("/destinations", {
  params: { limit: 100 },
});
      const data = response.data;

      setDestinations(
        Array.isArray(data)
          ? data
          : data.destinations || data.data || []
      );
    } catch (err) {
      console.error("Unable to load destinations:", err);
      setError("Unable to load destinations.");
    }
  };

  const fetchHotels = async (slug, searchText = "") => {
    if (!slug) {
      setHotels([]);
      setError("Please select a destination first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const params = { destination: slug };

      if (searchText.trim()) {
        params.search = searchText.trim();
      }

      const response = await api.get("/hotels", { params });
      setHotels(response.data.hotels || []);
    } catch (err) {
      console.error("Hotel search error:", err);
      setHotels([]);
      setError(
        err.response?.data?.message ||
          "Unable to search hotels. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const initializeHotels = async () => {
    try {
      const response = await api.get("/destinations", {
        params: { limit: 100 },
      });

      const data = response.data;

      const loadedDestinations = Array.isArray(data)
        ? data
        : data.destinations || data.data || [];

      setDestinations(loadedDestinations);

      const passedSlug = searchParams.get("destination");

      if (passedSlug) {
        const selected = loadedDestinations.find(
          (item) => item.slug === passedSlug
        );

        if (selected) {
          setDestination(selected.slug);
          setSelectedDestinationName(selected.name);
          await fetchHotels(selected.slug);
        }
      }
    } catch (err) {
      console.error("Unable to initialize hotels:", err);
      setError("Unable to load destinations.");
    }
  };

  initializeHotels();
}, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const selected = destinations.find(
      (item) => item.slug === destination
    );

    setSelectedDestinationName(selected?.name || "");

    fetchHotels(destination, search);
  };

  const handleReset = () => {
    setDestination("");
    setSearch("");
    setSelectedDestinationName("");
    setHotels([]);
    setError("");
  };

  return (
    <div className="hotels-page">
      <section className="hotels-hero">
        <div className="hotels-hero-content">
          <span className="hotels-eyebrow">
            <HotelIcon size={16} />
            PACKGO HOTEL COLLECTION
          </span>

          <h1>Find Your Perfect Stay</h1>

          <p>
            Discover comfortable stays for your next adventure.
            Choose your destination and find the right hotel.
          </p>

          <form className="hotel-search-bar" onSubmit={handleSearch}>
            <div className="hotel-search-field">
              <MapPin size={21} />

              <div className="hotel-search-input">
                <label htmlFor="hotel-destination">
                 
                </label>

                <select
                  id="hotel-destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                >
                  <option value="">Select a destination</option>

                  {destinations.map((item) => (
                    <option key={item._id} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div className="hotel-search-divider"></div>

            <div className="hotel-search-field hotel-name-field">
              <Search size={21} />

              <div className="hotel-search-input">
                <label htmlFor="hotel-name-search">
                 
                </label>

                <input
                  id="hotel-name-search"
                  type="text"
                  placeholder="Search hotel name(optional)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <button type="submit">
              <Search size={18} />
              Search Hotels
            </button>
          </form>
        </div>
      </section>

      <section className="hotels-main">
        <div className="hotels-heading">
          <div>
            <span className="hotels-section-label">
              EXPLORE ACCOMMODATIONS
            </span>

            <h2>
              {selectedDestinationName
                ? `Hotels in ${selectedDestinationName}`
                : "Explore Hotels"}
            </h2>

            <p>
              {selectedDestinationName
                ? `Discover stays in ${selectedDestinationName}.`
                : "Search for hotels in your preferred destination."}
            </p>
          </div>

          <div className="hotel-count">
            {hotels.length} Hotels Found
          </div>
        </div>

        <div className="hotel-results">
          {loading ? (
            <div className="hotel-message">
              <div className="hotel-loader"></div>
              <p>Finding the best stays for you...</p>
            </div>
          ) : error ? (
            <div className="hotel-message hotel-error">
              <p>{error}</p>
            </div>
          ) : !selectedDestinationName ? (
            <div className="hotel-message">
              <MapPin size={42} />
              <h3>Where would you like to stay?</h3>
              <p>
                Select your destination and search to discover
                available hotels.
              </p>
            </div>
          ) : hotels.length === 0 ? (
            <div className="hotel-message">
              <HotelIcon size={42} />
              <h3>No Hotels Found</h3>
              <p>
                No hotels match your search in {selectedDestinationName}.
                Try another hotel name.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  fetchHotels(destination, "");
                }}
              >
                Show All Hotels
              </button>
            </div>
          ) : (
            <div className="hotel-grid">
              {hotels.map((hotel) => (
                <article className="hotel-card" key={hotel._id}>
                  <div className="hotel-card-image">
                    <img
                      src={getHotelImage(hotel)}
                      alt={hotel.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <span className="hotel-rating">
                      <Star size={14} fill="currentColor" />
                      {Number(hotel.rating).toFixed(1)}
                    </span>
                  </div>

                  <div className="hotel-card-content">
                    <span className="hotel-location">
                      <MapPin size={15} />
                      {hotel.location}
                    </span>

                    <h3>{hotel.name}</h3>

                    <p className="hotel-description">
                      {hotel.description}
                    </p>

                    <div className="hotel-amenities">
                      {hotel.amenities?.slice(0, 3).map((amenity) => (
                        <span key={amenity}>
                          <Wifi size={13} />
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="hotel-card-bottom">
                      <div className="hotel-price">
                        <strong>
                          ₹
                          {Number(
                            hotel.pricePerNight
                          ).toLocaleString("en-IN")}
                        </strong>
                        <span>/ night</span>
                      </div>

                      <Link
                        to={`/hotel-details/${hotel._id}`}
                        className="hotel-view-button"
                      >
                        View Details <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {selectedDestinationName && (
          <div className="hotel-reset-area">
            <button type="button" onClick={handleReset}>
              Clear Search
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Hotels;
