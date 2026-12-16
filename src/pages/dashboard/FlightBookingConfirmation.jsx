
import React from "react";
import { Link, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import {
  CheckCircle,
  Plane,
  Users,
  IndianRupee,
  MapPin,
  Ticket,
  Download,
} from "lucide-react";
import "./FlightBookingConfirmation.css";

const FlightBookingConfirmation = () => {
  const location = useLocation();

  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="flight-confirmation-empty">
        <h2>Booking details unavailable</h2>
        <p>Please complete a flight booking first.</p>
        <Link to="/flights">Search Flights</Link>
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const pricePerPerson = Number(booking.pricePerPerson || 0);
  const passengerCount = Number(booking.passengers || 1);

  const totalAmount =
    booking.totalPrice != null
      ? Number(booking.totalPrice)
      : pricePerPerson * passengerCount;

  const downloadTicket = () => {
    const doc = new jsPDF();

    // =========================
    // PAGE 1 - BOOKING DETAILS
    // =========================

    doc.setFillColor(7, 91, 67);
    doc.rect(0, 0, 210, 42, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("PACKGO", 20, 19);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("FLIGHT BOOKING CONFIRMATION", 20, 29);

    doc.setTextColor(30, 40, 35);
    doc.setFontSize(17);
    doc.setFont("helvetica", "bold");
    doc.text("Flight Ticket", 20, 57);

    doc.setDrawColor(220, 220, 220);
    doc.line(20, 63, 190, 63);

    let y = 77;

    const addRow = (label, value) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(110, 110, 110);
      doc.text(label, 20, y);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(30, 40, 35);
      doc.text(String(value ?? "N/A"), 85, y);

      y += 12;
    };

    // Booking information
    addRow("Booking ID", booking._id);
    addRow("Booking Status", booking.status);
    addRow("Airline", booking.airline);
    addRow("Flight Number", booking.flightNumber);

    y += 5;

    doc.line(20, y, 190, y);
    y += 14;

    // Journey information
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(7, 91, 67);
    doc.text("Journey Details", 20, y);

    y += 13;

    addRow("From", booking.source);
    addRow("To", booking.destination);
    addRow("Departure Date", formatDate(booking.departureTime));
    addRow("Departure Time", formatTime(booking.departureTime));
    addRow("Arrival Date", formatDate(booking.arrivalTime));
    addRow("Arrival Time", formatTime(booking.arrivalTime));

    // =========================
    // PAGE 2 - PASSENGER DETAILS
    // =========================

    doc.addPage();

    y = 25;

    // Page heading
    doc.setFillColor(7, 91, 67);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("PACKGO - FLIGHT TICKET", 20, 19);

    y = 48;

    // Passenger Details
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(7, 91, 67);
    doc.text("Passenger Details", 20, y);

    y += 13;

    addRow("Passenger Name", booking.passengerName);
    addRow("Email", booking.passengerEmail);
    addRow("Phone", booking.passengerPhone);
    addRow("Passengers", passengerCount);

    // Payment Details
    y += 8;

    doc.setDrawColor(220, 220, 220);
    doc.line(20, y, 190, y);

    y += 14;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(7, 91, 67);
    doc.text("Payment Details", 20, y);

    y += 13;

    addRow(
      "Price Per Person",
      `INR ${formatPrice(pricePerPerson)}`
    );

    addRow(
      "Total Amount",
      `INR ${formatPrice(totalAmount)}`
    );

    addRow(
      "Booking Date",
      formatDate(booking.createdAt)
    );

    // Total amount highlight
    y += 8;

    doc.setFillColor(237, 247, 242);
    doc.roundedRect(20, y, 170, 22, 3, 3, "F");

    doc.setTextColor(7, 91, 67);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);

    doc.text(
      `TOTAL AMOUNT: INR ${formatPrice(totalAmount)}`,
      105,
      y + 14,
      { align: "center" }
    );

    // Demo disclaimer
    y += 35;

    doc.setDrawColor(220, 220, 220);
    doc.line(20, y, 190, y);

    y += 12;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(180, 50, 40);

    doc.text(
      "DEMO BOOKING - NOT A VALID AIRLINE TICKET",
      105,
      y,
      { align: "center" }
    );

    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);

    doc.text(
      "No actual airline ticket has been issued and no payment has been collected.",
      105,
      y,
      {
        align: "center",
        maxWidth: 165,
      }
    );

    // Download PDF
    doc.save(
      `PackGo-Flight-Ticket-${booking._id}.pdf`
    );
  };

  return (
    <div className="flight-confirmation-page">
      <div className="flight-confirmation-container">

        <div className="flight-confirmation-success">
          <div className="flight-confirmation-icon">
            <CheckCircle size={42} />
          </div>

          <h1>Booking Confirmed!</h1>

          <p>
            Your demo flight booking has been saved successfully.
          </p>

          <span>Thank you for choosing PackGo.</span>
        </div>

        <div className="flight-confirmation-card">

          <div className="flight-confirmation-card-header">
            <div>
              <span>PACKGO FLIGHTS</span>
              <h2>Booking Confirmation</h2>
            </div>

            <Ticket size={30} />
          </div>

          <div className="flight-confirmation-booking-id">
            <span>BOOKING ID</span>
            <strong>{booking._id}</strong>
          </div>

          <div className="flight-confirmation-airline">
            <div className="flight-confirmation-plane">
              <Plane size={24} />
            </div>

            <div>
              <h3>{booking.airline}</h3>
              <p>Flight {booking.flightNumber}</p>
            </div>

            <span className="flight-confirmation-status">
              {booking.status}
            </span>
          </div>

          <div className="flight-confirmation-route">
            <div>
              <span>FROM</span>
              <h2>{booking.source}</h2>
              <strong>{formatTime(booking.departureTime)}</strong>
              <p>{formatDate(booking.departureTime)}</p>
            </div>

            <div className="flight-confirmation-route-icon">
              <Plane size={22} />
            </div>

            <div>
              <span>TO</span>
              <h2>{booking.destination}</h2>
              <strong>{formatTime(booking.arrivalTime)}</strong>
              <p>{formatDate(booking.arrivalTime)}</p>
            </div>
          </div>

          <div className="flight-confirmation-divider"></div>

          <h3 className="flight-confirmation-section-title">
            Passenger Information
          </h3>

          <div className="flight-confirmation-info-grid">

            <div>
              <span>Passenger Name</span>
              <strong>{booking.passengerName}</strong>
            </div>

            <div>
              <span>Email Address</span>
              <strong>{booking.passengerEmail}</strong>
            </div>

            <div>
              <span>Phone Number</span>
              <strong>{booking.passengerPhone}</strong>
            </div>

            <div>
              <span>Passengers</span>
              <strong>
                <Users size={15} />
                {passengerCount}
              </strong>
            </div>

            <div>
              <span>Price Per Person</span>
              <strong>
                ₹{formatPrice(pricePerPerson)}
              </strong>
            </div>

            <div>
              <span>Booking Date</span>
              <strong>
                {formatDate(booking.createdAt)}
              </strong>
            </div>

          </div>

          <div className="flight-confirmation-total">
            <span>Total Amount</span>

            <strong>
              <IndianRupee size={21} />
              {formatPrice(totalAmount)}
            </strong>
          </div>

        </div>

        <div className="flight-confirmation-note">
          <MapPin size={17} />

          <p>
            This is a demonstration booking. No actual airline ticket
            has been issued and no payment has been collected.
          </p>
        </div>

        <button
          className="flight-download-ticket-button"
          onClick={downloadTicket}
        >
          <Download size={18} />
          Download Flight Ticket PDF
        </button>

        <div className="flight-confirmation-actions">

          <Link to="/flights">
            Search More Flights
          </Link>

          <Link to="/my-flight-bookings">
            View My Flight Bookings
          </Link>

        </div>

      </div>
    </div>
  );
};

export default FlightBookingConfirmation;
