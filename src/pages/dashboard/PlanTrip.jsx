
import { useEffect, useState } from "react";
import { useNavigate, useLocation  } from "react-router-dom";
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

function PlanTrip() {
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = useAuth();

  const passedDestination = location.state?.destination;

  const [destinations, setDestinations] = useState([]);
  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    destinationId: passedDestination?._id || "",
    startDate: "",
    endDate: "",
    travelers: 1,
    budget: "",
    status: "planned",
    notes: "",
  });
useEffect(() => {
  const fetchDestinations = async () => {
    try {
      setLoadingDestinations(true);
      setError("");

      // First request: get the first page and total page count
      const firstResponse = await axios.get(
        `${API}/destinations?page=1&limit=100`
      );

      const firstPageDestinations =
        firstResponse.data.destinations || [];

      const totalPages = firstResponse.data.totalPages || 1;

      // Fetch any remaining pages
      const remainingRequests = [];

      for (let page = 2; page <= totalPages; page++) {
        remainingRequests.push(
          axios.get(`${API}/destinations?page=${page}&limit=100`)
        );
      }

      const remainingResponses = await Promise.all(remainingRequests);

      const remainingDestinations = remainingResponses.flatMap(
        (response) => response.data.destinations || []
      );

      // Combine all destinations
      setDestinations([
        ...firstPageDestinations,
        ...remainingDestinations,
      ]);
      const selected = firstPageDestinations
  .concat(remainingDestinations)
  .find(
    (destination) =>
      destination._id === passedDestination?._id ||
      destination.slug === passedDestination?.slug
  );

if (selected) {
  setFormData((prev) => ({
    ...prev,
    destinationId: selected._id,
  }));
}

      console.log(
        "Total destinations loaded:",
        firstPageDestinations.length + remainingDestinations.length
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load destinations."
      );
    } finally {
      setLoadingDestinations(false);
    }
  };

  fetchDestinations();
}, [passedDestination]);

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

      await axios.post(
        `${API}/trips`,
        {
          destinationId: formData.destinationId,
          startDate: formData.startDate,
          endDate: formData.endDate,
          travelers: Number(formData.travelers),
          budget: Number(formData.budget || 0),
           status: formData.status,
          notes: formData.notes,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/my-trips", {
        state: { message: "Your trip has been created successfully!" },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save your trip. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="plan-trip-page">
      <div className="plan-trip-container">

   

        <div className="plan-trip-heading">
          <span className="plan-heading-icon">
            <Compass size={25} />
          </span>

          <p>YOUR NEXT ADVENTURE</p>
          <h1>Plan Your Trip</h1>
          <span>
            Create your journey with your preferred destination,
            dates and budget.
          </span>
        </div>

        <form className="plan-trip-form" onSubmit={handleSubmit}>

          <div className="form-section-heading">
            <span>01</span>
            <div>
              <h2>Choose Your Destination</h2>
              <p>Where would you like to travel?</p>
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
              disabled={loadingDestinations}
            >
              <option value="">
                {loadingDestinations
                  ? "Loading destinations..."
                  : "Choose a destination"}
              </option>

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

            {loadingDestinations && (
              <p className="destination-loading">
                <LoaderCircle size={15} className="loading-spin" />
                Loading destinations...
              </p>
            )}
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
              <p>Choose when and with whom you will travel.</p>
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
                min={new Date().toLocaleDateString("en-CA")}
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
                min={formData.startDate || new Date().toLocaleDateString("en-CA")}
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
                placeholder="e.g. 25000"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>
<div className="plan-form-group">
  <label htmlFor="status">
    <Compass size={17} />
    Journey Status
  </label>

  <select
    id="status"
    name="status"
    value={formData.status}
    onChange={handleChange}
  >
    <option value="planned">Planned</option>
    <option value="ongoing">Ongoing</option>
    <option value="completed">Completed</option>
  </select>
</div>
          </div>

          <div className="plan-form-divider"></div>

          <div className="form-section-heading">
            <span>03</span>
            <div>
              <h2>Additional Notes</h2>
              <p>Add anything important about your journey.</p>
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
              placeholder="Write your travel preferences, plans or special requirements..."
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
            disabled={saving || loadingDestinations}
          >
            {saving ? (
              <>
                <LoaderCircle size={19} className="loading-spin" />
                Saving Your Trip...
              </>
            ) : (
              <>
                Create My Trip
                <ArrowRight size={19} />
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default PlanTrip;
