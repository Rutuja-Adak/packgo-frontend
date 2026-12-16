
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  Star,
  Wifi,
  ArrowLeft,
  Phone,
  CheckCircle,
  Hotel as HotelIcon,
} from "lucide-react";
import "./HotelDetails.css";

const API = "http://localhost:5000/api";

const fallbackImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85";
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

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API}/hotels/${id}`);
        setHotel(response.data.hotel);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load hotel details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  if (loading) {
    return (
      <div className="hotel-details-message">
        <div className="hotel-loader"></div>
        <p>Loading hotel details...</p>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="hotel-details-message">
        <HotelIcon size={45} />
        <h2>Hotel Not Found</h2>
        <p>{error || "This hotel is unavailable."}</p>
        <Link to="/hotels" className="back-hotels-button">
          Back to Hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="hotel-details-page">
      <div className="hotel-details-container">
        <Link to="/hotels" className="hotel-back-link">
          <ArrowLeft size={17} /> Back to Hotels
        </Link>

        <div className="hotel-details-hero">
        <img
  src={getHotelImage(hotel)}
  alt={hotel.name}
  onError={(e) => {
    e.target.src = fallbackImage;
  }}
/>

          <div className="hotel-hero-overlay">
            <span className="hotel-details-label">
              <HotelIcon size={15} /> PACKGO HOTEL COLLECTION
            </span>

            <h1>{hotel.name}</h1>

            <p>
              <MapPin size={17} />
              {hotel.location}
              {hotel.destination?.name
                ? ` · ${hotel.destination.name}`
                : ""}
            </p>
          </div>
        </div>

        <div className="hotel-details-layout">
          <main className="hotel-details-main">
            <section className="hotel-details-section">
              <div className="hotel-title-row">
                <div>
                  <span className="hotel-details-small-label">
                    ACCOMMODATION DETAILS
                  </span>
                  <h2>{hotel.name}</h2>
                </div>

                <div className="hotel-details-rating">
                  <Star size={17} fill="currentColor" />
                  {Number(hotel.rating).toFixed(1)}
                  <span>({hotel.totalReviews} reviews)</span>
                </div>
              </div>

              <p className="hotel-full-description">
                {hotel.description}
              </p>
            </section>

            <section className="hotel-details-section">
              <h3>About This Stay</h3>
              <p>
                Enjoy a comfortable stay with convenient amenities.
                This demo accommodation listing is part of the PackGo
                hotel collection.
              </p>
            </section>

            <section className="hotel-details-section">
              <h3>Available Amenities</h3>

              <div className="hotel-details-amenities">
                {hotel.amenities?.length > 0 ? (
                  hotel.amenities.map((amenity) => (
                    <div className="hotel-amenity-item" key={amenity}>
                      <CheckCircle size={17} />
                      {amenity}
                    </div>
                  ))
                ) : (
                  <p>Amenities information is not available.</p>
                )}
              </div>
            </section>

            <section className="hotel-details-section">
              <h3>Location</h3>
              <div className="hotel-location-box">
                <MapPin size={22} />
                <div>
                  <strong>{hotel.location}</strong>
                  <p>{hotel.address || "Address not provided."}</p>
                </div>
              </div>
            </section>
          </main>

          <aside className="hotel-booking-card">
            <span className="hotel-booking-label">YOUR STAY</span>

            <div className="hotel-booking-rating">
              <Star size={16} fill="currentColor" />
              {Number(hotel.rating).toFixed(1)} Rating
            </div>

            <div className="hotel-booking-price">
              <strong>
                ₹{hotel.pricePerNight.toLocaleString("en-IN")}
              </strong>
              <span>/ night</span>
            </div>

            <p className="hotel-price-note">
              Price shown is the demo listing price.
            </p>

            {hotel.contactNumber && (
              <a
                href={`tel:${hotel.contactNumber}`}
                className="hotel-contact-button"
              >
                <Phone size={17} /> Contact Hotel
              </a>
            )}
<button
  className="hotel-book-now-button"
  onClick={() => navigate(`/hotel-booking/${hotel._id}`)}
>
  Book Now
</button>

            <p className="hotel-booking-note">
              Booking functionality is coming soon.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
