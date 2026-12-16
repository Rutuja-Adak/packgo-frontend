
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import axios from "axios";
import {
  ArrowLeft,
  CalendarDays,
  Users,
  BedDouble,
  MapPin,
  ClipboardList,
  IndianRupee,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./BookingDetails.css";

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const BookingDetails = () => {
  const { id } = useParams();
  const { token } = useAuth();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/bookings/my-bookings",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const foundBooking = response.data.bookings?.find(
          (item) => item._id === id
        );

        if (!foundBooking) {
          setError("Booking not found.");
          return;
        }

        setBooking(foundBooking);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load booking details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchBooking();
  }, [id, token]);

  const downloadReceipt = () => {
  const doc = new jsPDF();

  doc.setFillColor(40, 91, 67);
  doc.rect(0, 0, 210, 42, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(25);
  doc.setFont("helvetica", "bold");
  doc.text("PACKGO", 20, 20);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("HOTEL BOOKING RECEIPT", 20, 30);

  doc.setTextColor(40, 57, 46);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Booking Information", 20, 60);

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  const details = [
    ["Booking ID", booking._id],
    ["Hotel", booking.hotel?.name || "Hotel unavailable"],
    ["Location", booking.hotel?.location || "Not available"],
    ["Check-in", formatDate(booking.checkIn)],
    ["Check-out", formatDate(booking.checkOut)],
    ["Guests", String(booking.guests)],
    ["Rooms", String(booking.rooms)],
    ["Booking Date", formatDate(booking.createdAt)],
    ["Booking Status", booking.status],
  ];

  let y = 75;

  details.forEach(([label, value]) => {
    doc.setFont("helvetica", "bold");
    doc.text(`${label}:`, 20, y);

    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(String(value), 115);
    doc.text(lines, 75, y);

    y += Math.max(12, lines.length * 6);
  });

  doc.setDrawColor(210, 220, 212);
  doc.line(20, y + 3, 190, y + 3);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(40, 91, 67);
  doc.text(
    `Total Amount: Rs. ${Number(booking.totalPrice || 0).toLocaleString("en-IN")}`,
    20,
    y + 17
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120, 130, 120);
  doc.text("Thank you for choosing PackGo!", 20, 270);
  doc.text("Demo booking receipt - No payment collected.", 20, 277);

  doc.save(`PackGo-Receipt-${booking._id}.pdf`);
};

  if (loading) {
    return <div className="booking-details-message">Loading booking details...</div>;
  }

  if (error || !booking) {
    return (
      <div className="booking-details-message">
        <h2>{error || "Booking not found."}</h2>
        <Link to="/my-bookings">Back to My Bookings</Link>
      </div>
    );
  }

  return (
    <div className="booking-details-page">
      <div className="booking-details-container">
        <Link to="/my-bookings" className="booking-details-back">
          <ArrowLeft size={17} />
          Back to My Bookings
        </Link>

        <div className="booking-details-card">
          <div className="booking-details-heading">
            <span>PACKGO RESERVATION</span>
            <h1>Booking Details</h1>
            <span className={`booking-status ${booking.status}`}>
              {booking.status}
            </span>
          </div>

          <div className="booking-details-hotel">
            <h2>{booking.hotel?.name || "Hotel unavailable"}</h2>
            <p>
              <MapPin size={16} />
              {booking.hotel?.location || "Location unavailable"}
            </p>
          </div>

          <div className="booking-details-grid">
            <div>
              <span><ClipboardList size={17} /> Booking ID</span>
              <strong>{booking._id}</strong>
            </div>

            <div>
              <span><CalendarDays size={17} /> Check-in</span>
              <strong>{formatDate(booking.checkIn)}</strong>
            </div>

            <div>
              <span><CalendarDays size={17} /> Check-out</span>
              <strong>{formatDate(booking.checkOut)}</strong>
            </div>

            <div>
              <span><Users size={17} /> Guests</span>
              <strong>{booking.guests}</strong>
            </div>

            <div>
              <span><BedDouble size={17} /> Rooms</span>
              <strong>{booking.rooms}</strong>
            </div>

            <div>
              <span><CalendarDays size={17} /> Booking Date</span>
              <strong>{formatDate(booking.createdAt)}</strong>
            </div>
          </div>

          <div className="booking-details-total">
            <span>Total Booking Amount</span>
            <strong>
              <IndianRupee size={20} />
              {Number(booking.totalPrice || 0).toLocaleString("en-IN")}
            </strong>
          </div>
          <button
  type="button"
  className="download-receipt-button"
  onClick={downloadReceipt}
>
  Download Booking Receipt
</button>

          <p className="booking-details-note">
            This is a demo reservation. No payment has been collected.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
