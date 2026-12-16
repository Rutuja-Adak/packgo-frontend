
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

import { useAuth } from "../context/AuthContext";

import {
  MapPin,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Ticket,
  Compass,
  Camera,
  Tag,
} from "lucide-react";

import "./DestinationDetails.css";

function DestinationDetails() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { slug } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handlePlanTrip = () => {
    navigate(
      user ? "/plan-trip" : "/register",
      {
        state: {
          from: {
            pathname: "/plan-trip",
            state: {
              destination,
            },
          },
          destination,
        },
      }
    );
  };

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/destinations/${slug}`);

        setDestination(
          response.data.destination || response.data
        );
      } catch (err) {
        console.error("Destination fetch error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load destination details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [slug]);

  if (loading) {
    return (
      <div className="destination-details-status">
        Loading destination...
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="destination-details-status">
        <h2>Destination not found</h2>
        <p>{error || "This destination is unavailable."}</p>

        <Link to="/explore" className="details-back-link">
          <ArrowLeft size={17} />
          Back to Explore
        </Link>
      </div>
    );
  }

  // Additional gallery images (avoid repeating the main image)
  const galleryImages = [
    ...new Set(
      (Array.isArray(destination.gallery)
        ? destination.gallery
        : []
      )
        .filter(Boolean)
        .filter((image) => image !== destination.image)
    ),
  ];

  // Show only information that exists in MongoDB
  const information = [
    {
      label: "Region",
      value: destination.region,
      icon: Compass,
    },
    {
      label: "Category",
      value: destination.category,
      icon: Tag,
    },
    {
      label: "Best Time to Visit",
      value: destination.bestTimeToVisit,
      icon: CalendarDays,
    },
    {
      label: "Entry Fee",
      value: destination.entryFee,
      icon: Ticket,
    },
  ].filter(
    (item) =>
      item.value !== undefined &&
      item.value !== null &&
      item.value !== ""
  );

  const highlights = Array.isArray(destination.tags)
    ? destination.tags.filter(Boolean)
    : [];

  return (
    <div className="destination-details-page">

      {/* Breadcrumb */}
      <div className="details-container">
        <div className="details-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/explore">Explore</Link>
          <span>/</span>
          <span className="breadcrumb-current">
            {destination.name}
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="details-hero">
        {destination.image ? (
          <img
            src={destination.image}
            alt={destination.name}
            className="details-hero-image"
          />
        ) : (
          <div className="details-hero-placeholder">
            No destination image available
          </div>
        )}

        <div className="details-hero-overlay"></div>

        <div className="details-hero-content">
          {destination.region && (
            <span className="details-region">
              {destination.region}
            </span>
          )}

          <h1>{destination.name}</h1>

          {(destination.city || destination.state) && (
            <p className="details-location">
              <MapPin size={18} />

              {[destination.city, destination.state]
                .filter(Boolean)
                .join(", ")}
            </p>
          )}

          <button
            type="button"
            className="details-hero-plan-button"
            onClick={handlePlanTrip}
          >
            PLAN THIS TRIP
            <ArrowRight size={19} />
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="details-container details-main">

        {/* Description */}
        <section className="details-overview">
          <div className="details-section-heading">
            <div>
              <span className="details-eyebrow">
                DISCOVER THIS PLACE
              </span>

              <h2>About {destination.name}</h2>
            </div>
          </div>

          <p className="details-description">
            {destination.description ||
              `Discover ${destination.name} and explore what makes this destination special.`}
          </p>
        </section>

        {/* Information */}
        {information.length > 0 && (
          <section className="details-information">
            <h2>Destination Information</h2>

            <div className="details-info-grid">
              {information.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="details-info-card"
                    key={item.label}
                  >
                    <div className="details-info-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Gallery */}
        {galleryImages.length > 0 && (
          <section className="details-gallery-section">
            <div className="details-section-heading">
              <div>
                <span className="details-eyebrow">
                  PHOTO GALLERY
                </span>

                <h2>Explore the Views</h2>
              </div>

              <Camera size={24} />
            </div>

            <div className="details-gallery">
              {galleryImages.map((image, index) => (
                <div
                  className="details-gallery-item"
                  key={`${image}-${index}`}
                >
                  <img
                    src={image}
                    alt={`${destination.name} view ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Highlights */}
        {highlights.length > 0 && (
          <section className="details-highlights">
            <div className="details-section-heading">
              <div>
                <span className="details-eyebrow">
                  WHAT MAKES IT SPECIAL
                </span>

                <h2>Highlights</h2>
              </div>
            </div>

            <div className="details-tags">
              {highlights.map((tag, index) => (
                <span className="details-tag" key={`${tag}-${index}`}>
                  <Tag size={14} />
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="details-cta">
          <div>
            <span>YOUR NEXT ADVENTURE STARTS HERE</span>
            <h2>Ready to explore {destination.name}?</h2>
            <p>
              Start planning your journey and make your next
              travel experience unforgettable.
            </p>
          </div>

          <div className="details-cta-actions">
            <button
              type="button"
              onClick={handlePlanTrip}
              className="details-cta-button"
            >
              Plan a Trip
              <ArrowRight size={18} />
            </button>

            <Link to="/explore" className="details-explore-link">
              Explore More
            </Link>
          </div>
        </section>

        {/* Back Link */}
        <div className="details-bottom-link">
          <Link to="/explore">
            <ArrowLeft size={17} />
            Back to all destinations
          </Link>
        </div>

      </main>
    </div>
  );
}

export default DestinationDetails;
