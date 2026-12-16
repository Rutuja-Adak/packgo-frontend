
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { Search, ArrowRight, MapPin } from "lucide-react";
import "./Explore.css";

const API = "http://localhost:5000/api";
const LIMIT = 8;

const regions = [
  "All",
  "North India",
  "South India",
  "West India",
  "East India",
  "Central India",
  "Northeast India",
];

function Explore() {
  const [searchParams] = useSearchParams();

  const [allDestinations, setAllDestinations] = useState([]);
  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH ALL 50 DESTINATIONS
  useEffect(() => {
    const controller = new AbortController();

    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API}/destinations`,
          {
            params: {
              page: 1,
              limit: 50,
            },
            signal: controller.signal,
          }
        );

        const data = response.data;

        const destinationList = Array.isArray(data)
          ? data
          : Array.isArray(data.destinations)
          ? data.destinations
          : [];

        setAllDestinations(destinationList);

      } catch (err) {
        if (err.name !== "CanceledError") {
          console.error("Destination API error:", err);
          setError(
            "Unable to load destinations. Please check your backend server."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDestinations();

    return () => {
      controller.abort();
    };
  }, []);

  // REGION FILTER + SEARCH
  const filteredDestinations = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return allDestinations.filter((destination) => {
      const destinationRegion = (
        destination.region || ""
      ).trim().toLowerCase();

      const selected = selectedRegion.trim().toLowerCase();

      const matchesRegion =
        selectedRegion === "All" ||
        destinationRegion === selected;

      const matchesSearch =
        !searchText ||
        [
          destination.name,
          destination.city,
          destination.state,
        ].some((value) =>
          (value || "").toLowerCase().includes(searchText)
        );

      return matchesRegion && matchesSearch;
    });
  }, [allDestinations, selectedRegion, search]);

  // PAGINATION
  const totalDestinations = filteredDestinations.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalDestinations / LIMIT)
  );

  const paginatedDestinations = useMemo(() => {
    const startIndex = (currentPage - 1) * LIMIT;

    return filteredDestinations.slice(
      startIndex,
      startIndex + LIMIT
    );
  }, [filteredDestinations, currentPage]);

  // FEATURED DESTINATION

const featuredDestination =
  paginatedDestinations.length > 0
    ? (
        paginatedDestinations.find(
          (destination) => destination.featured
        ) || paginatedDestinations[0]
      )
    : null;

  // REMAINING DESTINATIONS
  const displayedDestinations = paginatedDestinations.filter(
    (destination) =>
      destination._id !== featuredDestination?._id
  );

  // ITEM COUNTER
  const startItem =
    totalDestinations === 0
      ? 0
      : (currentPage - 1) * LIMIT + 1;

  const endItem = Math.min(
    currentPage * LIMIT,
    totalDestinations
  );

  // VISIBLE PAGE NUMBERS
  const getVisiblePages = () => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  // SEARCH
  const handleSearch = (event) => {
    event.preventDefault();
    setCurrentPage(1);
  };

  // REGION FILTER
  const handleRegionChange = (region) => {
    setSelectedRegion(region);
    setCurrentPage(1);
  };

  // PAGE CHANGE
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="explore-page">

      {/* PAGE HEADER */}
      <section className="explore-header">

        <p className="explore-label">
          YOUR NEXT ADVENTURE
        </p>

        <h1>Explore India</h1>

        <p className="explore-subtitle">
          Discover beautiful places, hidden gems and
          unforgettable experiences across India.
        </p>

        {/* SEARCH BAR */}
        <form
          className="explore-search"
          onSubmit={handleSearch}
        >
          <Search size={21} />

          <input
            type="text"
            placeholder="Search destinations,cities or states(Jaipur,Rajstan,Manali)..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <button type="submit">
            SEARCH
          </button>
        </form>

      </section>

      {/* MAIN CONTENT */}
      <section className="explore-content">

        {/* FILTER HEADING */}
        <div className="filter-heading">

          <div>
            <p className="explore-label">
              FIND YOUR PLACE
            </p>

            <h2>Discover Destinations</h2>
          </div>

          <p className="destination-count">
            {totalDestinations} destinations
          </p>

        </div>

        {/* REGION FILTERS */}
        <div className="region-filters">

          {regions.map((region) => (
            <button
              key={region}
              type="button"
              className={
                selectedRegion === region ? "active" : ""
              }
              onClick={() => handleRegionChange(region)}
            >
              {region}
            </button>
          ))}

        </div>

        {/* LOADING */}
        {loading && (
          <div className="explore-message">
            Loading destinations...
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="explore-message error-message">
            {error}
          </div>
        )}

        {!loading && !error && (
          <>

            {/* FEATURED DESTINATION */}
            {featuredDestination && (
              <section className="featured-destination">

                <img
                  src={
                    featuredDestination.image ||
                    "https://placehold.co/1200x600?text=Destination"
                  }
                  alt={featuredDestination.name}
                />

                <div className="featured-overlay"></div>

                <div className="featured-info">

                  <span>
                    FEATURED DESTINATION
                  </span>

                  <h2>
                    {featuredDestination.name}
                  </h2>

                  <p>
                    <MapPin size={16} />

                    {featuredDestination.city},{" "}
                    {featuredDestination.state}
                  </p>

                  <p className="featured-description">
                    {featuredDestination.description}
                  </p>

                  <Link
  to={`/destinations/${featuredDestination.slug}`}
  className="featured-button"
>
                    EXPLORE DESTINATION
                    <ArrowRight size={17} />
                  </Link>

                </div>

              </section>
            )}

            {/* DISCOVER MORE HEADING */}
            <div className="discover-more-heading">

              <div>
                <h2>Discover more</h2>

                <p>
                  Curated escapes and royal sanctuaries
                  across the subcontinent.
                </p>
              </div>

              <span>
                SHOWING {startItem}–{endItem} OF{" "}
                {totalDestinations} PLACES
              </span>

            </div>

            {/* DESTINATION GRID */}
            <div className="destination-grid">

              {displayedDestinations.map((destination) => (
                <Link
  to={`/destinations/${destination.slug}`}
  className="explore-card"
  key={destination._id}
>

                  <img
                    src={
                      destination.image ||
                      "https://placehold.co/600x400?text=Destination"
                    }
                    alt={destination.name}
                    className="destination-image"
                    loading="lazy"
                  />

                  <div className="card-image-overlay"></div>

                  <span className="card-region">
                    {destination.region}
                  </span>

                  <div className="explore-card-info">

                    <h3>
                      {destination.name}
                    </h3>

                    <p className="card-location">
                      <MapPin size={13} />

                      {destination.city},{" "}
                      {destination.state}
                    </p>

                    <span className="card-category">
                      {destination.category}
                    </span>

                    {destination.description && (
                      <p className="card-description">
                        {destination.description}
                      </p>
                    )}

                    <span className="card-explore">
                      EXPLORE PLACE
                      <ArrowRight size={14} />
                    </span>

                  </div>

                </Link>
              ))}

            </div>

            {/* NO DESTINATIONS */}
            {totalDestinations === 0 && (
              <div className="explore-message">
                No destinations found. Try another search.
              </div>
            )}

            {/* PAGINATION FOOTER */}
            {totalDestinations > 0 && (
              <div className="pagination-footer">

                <p className="page-status">
                  Page <strong>{currentPage}</strong> of{" "}
                  <strong>{totalPages}</strong>
                </p>

                <nav
                  className="pagination"
                  aria-label="Destination pages"
                >

                  <button
                    type="button"
                    className="pagination-previous"
                    disabled={currentPage === 1}
                    onClick={() =>
                      handlePageChange(currentPage - 1)
                    }
                  >
                    <span>‹</span> PREVIOUS
                  </button>

                  {getVisiblePages().map((page, index) =>
                    page === "..." ? (
                      <span
                        className="pagination-ellipsis"
                        key={`ellipsis-${index}`}
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        type="button"
                        key={page}
                        className={
                          currentPage === page ? "active" : ""
                        }
                        aria-current={
                          currentPage === page
                            ? "page"
                            : undefined
                        }
                        onClick={() =>
                          handlePageChange(page)
                        }
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    className="pagination-next"
                    disabled={currentPage === totalPages}
                    onClick={() =>
                      handlePageChange(currentPage + 1)
                    }
                  >
                    NEXT <span>›</span>
                  </button>

                </nav>

              </div>
            )}

          </>
        )}

      </section>

    </div>
  );
}

export default Explore;
