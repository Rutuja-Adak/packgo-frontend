
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  FileText,
  ArrowLeft,
  ArrowRight,
  Compass,
  LoaderCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./PlanTrip.css";

const API = "http://localhost:5000/api";

function EditTrip() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = useAuth();

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    destinationId: "",
    startDate: "",
    endDate: "",
    travelers: 1,
    budget: "",
    notes: "",
  });

  useEffect(() => {
    const fetchTripData = async () => {
      try {
        setLoading(true);
        setError("");

        const [tripResponse, destinationResponse] = await Promise.all([
          axios.get(`${API}/trips/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          axios.get(`${API}/destinations?page=1&limit=100`),
        ]);

        const trip = tripResponse.data.trip;
        const destinationList =
          destinationResponse.data.destinations || [];

        const totalPages = destinationResponse.data.totalPages || 1;
        const remainingRequests = [];

        for (let page = 2; page <= totalPages; page++) {
          remainingRequests.push(
            axios.get(`${API}/destinations?page=${page}&limit=100`)
          );
        }

        const remainingResponses = await Promise.all(remainingRequests);

        const allDestinations = [
          ...destinationList,
          ...remainingResponses.flatMap(
            (response) => response.data.destinations || []
          ),
        ];

        setDestinations(allDestinations);

        setFormData({
          destinationId: trip.destination?._id || "",
          startDate: trip.startDate?.slice(0, 10) || "",
          endDate: trip.endDate?.slice(0, 10) || "",
          travelers: trip.travelers || 1,
          budget: trip.budget ?? "",
          notes: trip.notes || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load trip details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token && id) {
      fetchTripData();
    }
  }, [token, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const selectedDestination = destinations.find(
    (destination) => destination._id === formData.destinationId
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.destinationId) {
      setError("Please select a destination.");
      return;
    }

    if (!formData.startDate || !formData.endDate) {
      setError("Please select both travel dates.");
      return;
    }

    if (formData.endDate < formData.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    try {
      setSaving(true);

      await axios.put(
        `${API}/trips/${id}`,
        {
          destinationId: formData.destinationId,
          startDate: formData.startDate,
          endDate: formData.endDate,
          travelers: Number(formData.travelers),
          budget: Number(formData.budget || 0),
          notes: formData.notes,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/my-trips", {
        state: {
          message: "Your trip has been updated successfully!",
        },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update your trip. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="my-trips-loading">
        <LoaderCircle size={35} className="loading-spin" />
        <p>Loading trip details...</p>
      </div>
    );
  }

  if (error && !formData.destinationId) {
    return (
      <div className="my-trips-loading">
        <p>{error}</p>
        <button onClick={() => navigate("/my-trips")}>
          Back to My Trips
        </button>
      </div>
    );
  }

  return (
    <div className="plan-trip-page">
      <div className="plan-trip-container">

        <button
          className="plan-back-button"
          onClick={() => navigate("/my-trips")}
        >
          <ArrowLeft size={17} />
          Back to My Trips
        </button>

        <div className="plan-trip-heading">
          <span className="plan-heading-icon">
            <Compass size={25} />
          </span>

          <p>UPDATE YOUR ADVENTURE</p>
          <h1>Edit Your Trip</h1>
          <span>
            Update your destination, travel dates and other details.
          </span>
        </div>

        <form className="plan-trip-form" onSubmit={handleSubmit}>

          <div className="form-section-heading">
            <span>01</span>
            <div>
              <h2>Choose Your Destination</h2>
              <p>Change your travel destination if needed.</p>
            </div>
          </div>

          <div className="plan-form-group">
            <label htmlFor="destinationId">
              <MapPin size={17} />
              Select Destination
            </label>

            <select
              id="destinationId"
              name="destinationId"
              value={formData.destinationId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a destination</option>

              {destinations.map((destination) => (
                <option
                  key={destination._id}
                  value={destination._id}
                >
                  {destination.name} — {destination.city},{" "}
                  {destination.state}
                </option>
              ))}
            </select>
          </div>

          {selectedDestination && (
            <div className="selected-destination">
              <img
                src={selectedDestination.image}
                alt={selectedDestination.name}
              />

              <div>
                <span>{selectedDestination.region}</span>
                <h3>{selectedDestination.name}</h3>
                <p>
                  {selectedDestination.city},{" "}
                  {selectedDestination.state}
                </p>
              </div>
            </div>
          )}

          <div className="plan-form-divider"></div>

          <div className="form-section-heading">
            <span>02</span>
            <div>
              <h2>Travel Details</h2>
              <p>Update your travel dates and group size.</p>
            </div>
          </div>

          <div className="plan-form-grid">

            <div className="plan-form-group">
              <label htmlFor="startDate">
                <CalendarDays size={17} />
                Start Date
              </label>

              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="plan-form-group">
              <label htmlFor="endDate">
                <CalendarDays size={17} />
                End Date
              </label>

              <input
                type="date"
                id="endDate"
                name="endDate"
                min={formData.startDate || undefined}
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="plan-form-group">
              <label htmlFor="travelers">
                <Users size={17} />
                Number of Travellers
              </label>

              <input
                type="number"
                id="travelers"
                name="travelers"
                min="1"
                max="50"
                value={formData.travelers}
                onChange={handleChange}
                required
              />
            </div>

            <div className="plan-form-group">
              <label htmlFor="budget">
                <Wallet size={17} />
                Estimated Budget (₹)
              </label>

              <input
                type="number"
                id="budget"
                name="budget"
                min="0"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="plan-form-divider"></div>

          <div className="form-section-heading">
            <span>03</span>
            <div>
              <h2>Additional Notes</h2>
              <p>Update your travel preferences or requirements.</p>
            </div>
          </div>

          <div className="plan-form-group">
            <label htmlFor="notes">
              <FileText size={17} />
              Trip Notes (Optional)
            </label>

            <textarea
              id="notes"
              name="notes"
              rows="4"
              maxLength="1000"
              placeholder="Write your travel preferences..."
              value={formData.notes}
              onChange={handleChange}
            />

            <span className="notes-count">
              {formData.notes.length}/1000 characters
            </span>
          </div>

          {error && (
            <div className="plan-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="create-trip-button"
            disabled={saving}
          >
            {saving ? (
              <>
                <LoaderCircle size={19} className="loading-spin" />
                Updating Your Trip...
              </>
            ) : (
              <>
                Save Changes
                <ArrowRight size={19} />
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default EditTrip;
