
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  CalendarDays,
  Users,
  BedDouble,
  ArrowLeft,
  MapPin,
  IndianRupee,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./HotelBooking.css";

const fallbackImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85";

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const HotelBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [hotel, setHotel] = useState(null);
  const [hotelLoading, setHotelLoading] = useState(true);

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    rooms: 1,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/hotels/${id}`
        );

        setHotel(response.data.hotel);
      } catch (err) {
        setError("Unable to load hotel details.");
      } finally {
        setHotelLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;

    const start = new Date(`${formData.checkIn}T00:00:00`);
    const end = new Date(`${formData.checkOut}T00:00:00`);

    return Math.max(0, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  };

  const nights = calculateNights();
  const totalPrice =
    hotel && nights > 0
      ? hotel.pricePerNight * nights * Number(formData.rooms)
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Number(formData.guests) > Number(formData.rooms) * 2) {
  setError("Maximum 2 guests are allowed per room.");
  return;
}

    if (!hotel) {
      setError("Hotel details are not available.");
      return;
    }

    if (formData.checkIn < getToday()) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (formData.checkOut <= formData.checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/bookings",
        {
          hotelId: id,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: Number(formData.guests),
          rooms: Number(formData.rooms),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
  navigate("/booking-confirmation", {
    state: {
      booking: response.data.booking,
      hotel,
    },
  });
}
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create booking."
      );
    } finally {
      setLoading(false);
    }
  };

  if (hotelLoading) {
    return (
      <div className="bookings-message">
        Loading hotel details...
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="bookings-message">
        {error || "Hotel not found."}
      </div>
    );
  }

  return (
    <div className="hotel-booking-page">
      <div className="hotel-booking-container">
        <button
          className="booking-back-button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} />
          Back to Hotel
        </button>

        <div className="hotel-booking-card">
          <div className="booking-heading">
            <span>PACKGO HOTEL BOOKING</span>
            <h1>Reserve Your Stay</h1>
            <p>Choose your dates and review your booking details.</p>
          </div>

          {error && <div className="booking-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="booking-form-grid">
              <div className="booking-form-group">
                <label>Check-in Date</label>
                <div className="booking-input-wrapper">
                  <CalendarDays size={18} />
                  <input
                    type="date"
                    name="checkIn"
                    min={getToday()}
                    value={formData.checkIn}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="booking-form-group">
                <label>Check-out Date</label>
                <div className="booking-input-wrapper">
                  <CalendarDays size={18} />
                  <input
                    type="date"
                    name="checkOut"
                    min={formData.checkIn || getToday()}
                    value={formData.checkOut}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="booking-form-group">
                <label>Guests</label>
                <div className="booking-input-wrapper">
                  <Users size={18} />
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="booking-form-group">
                <label>Rooms</label>
                <div className="booking-input-wrapper">
                  <BedDouble size={18} />
                  <select
                    name="rooms"
                    value={formData.rooms}
                    onChange={handleChange}
                  >
                    {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Room" : "Rooms"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* BOOKING SUMMARY */}
            <div className="booking-summary">
              <h2>Booking Summary</h2>

              <div className="booking-summary-hotel">
                <img
                  src={hotel.image || fallbackImage}
                  alt={hotel.name}
                  onError={(e) => {
                    e.currentTarget.src = fallbackImage;
                  }}
                />

                <div>
                  <h3>{hotel.name}</h3>
                  <p>
                    <MapPin size={14} />
                    {hotel.location}
                  </p>
                </div>
              </div>

              <div className="booking-summary-row">
                <span>Price per night</span>
                <strong>₹{hotel.pricePerNight.toLocaleString("en-IN")}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Number of nights</span>
                <strong>{nights}</strong>
              </div>

              <div className="booking-summary-row">
                <span>Number of rooms</span>
                <strong>{formData.rooms}</strong>
              </div>

              <div className="booking-summary-row booking-total-row">
                <span>Estimated Total</span>
                <strong>
                  <IndianRupee size={17} />
                  {totalPrice.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <button
              type="submit"
              className="confirm-booking-button"
              disabled={loading}
            >
              {loading ? "Processing..." : "Confirm Booking"}
            </button>

            <p className="booking-note">
              Demo booking only. No payment will be collected.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HotelBooking;
