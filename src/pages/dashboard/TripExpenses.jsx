
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Plus,
  Wallet,
  IndianRupee,
  Trash2,
  Pencil,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./TripExpenses.css";

const API = "http://localhost:5000/api";

const categories = [
  "Flights",
  "Hotels",
  "Food",
  "Transport",
  "Shopping",
  "Activities",
  "Other",
];

const initialForm = {
  title: "",
  category: "Food",
  amount: "",
  expenseDate: new Date().toISOString().split("T")[0],
  notes: "",
};

const TripExpenses = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [trip, setTrip] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({
    totalSpent: 0,
    remainingBudget: 0,
    totalExpenses: 0,
    categoryTotals: [],
    overBudget: false,
  });

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [tripResponse, expenseResponse] = await Promise.all([
        axios.get(`${API}/trips/${tripId}`, { headers }),
        axios.get(`${API}/expenses/trip/${tripId}`, { headers }),
      ]);

      setTrip(tripResponse.data.trip);
      setExpenses(expenseResponse.data.expenses || []);

      setSummary({
        totalSpent: expenseResponse.data.totalSpent || 0,
        remainingBudget: expenseResponse.data.remainingBudget || 0,
        totalExpenses: expenseResponse.data.totalExpenses || 0,
        categoryTotals: expenseResponse.data.categoryTotals || [],
        overBudget: expenseResponse.data.overBudget || false,
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load trip expenses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && tripId) {
      fetchData();
    }
  }, [token, tripId]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...form,
        tripId,
        amount: Number(form.amount),
      };

      if (editingId) {
        await axios.put(
          `${API}/expenses/${editingId}`,
          payload,
          { headers }
        );
      } else {
        await axios.post(
          `${API}/expenses`,
          payload,
          { headers }
        );
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save expense."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (expense) => {
    setForm({
      title: expense.title,
      category: expense.category,
      amount: expense.amount,
      expenseDate: expense.expenseDate
        ? new Date(expense.expenseDate).toISOString().split("T")[0]
        : "",
      notes: expense.notes || "",
    });

    setEditingId(expense._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (expenseId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await axios.delete(`${API}/expenses/${expenseId}`, {
        headers,
      });

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete expense."
      );
    }
  };

  const cancelForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="expense-loading">Loading expenses...</div>;
  }

  if (error && !trip) {
    return (
      <div className="expense-error-page">
        <p>{error}</p>
        <button onClick={() => navigate("/my-trips")}>
          Back to My Trips
        </button>
      </div>
    );
  }

  const destination = trip?.destination;

  return (
    <div className="trip-expenses-page">
      <div className="expenses-container">

        <button
          className="expenses-back-button"
          onClick={() => navigate("/my-trips")}
        >
          <ArrowLeft size={18} />
          Back to My Trips
        </button>

        <div className="expenses-heading">
          <div>
            <span className="expenses-eyebrow">TRIP MANAGEMENT</span>
            <h1>Expense Manager</h1>
            <p>
              Track and manage your travel spending in one place.
            </p>
          </div>

          <button
            className="add-expense-button"
            onClick={() => {
              if (showForm) {
                cancelForm();
              } else {
                setForm(initialForm);
                setEditingId(null);
                setShowForm(true);
              }
            }}
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Add Expense"}
          </button>
        </div>

        {destination && (
          <div className="expense-trip-info">
            <div>
              <span>Your Trip</span>
              <h2>{destination.name}</h2>
              <p>
                {destination.city}, {destination.state}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="expense-error-message">{error}</div>
        )}

        <div className="expense-summary-grid">
          <div className="expense-summary-card">
            <div className="expense-summary-icon">
              <Wallet size={22} />
            </div>
            <span>Total Budget</span>
            <h2>
              ₹{Number(trip?.budget || 0).toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="expense-summary-card">
            <div className="expense-summary-icon">
              <IndianRupee size={22} />
            </div>
            <span>Total Spent</span>
            <h2>
              ₹{summary.totalSpent.toLocaleString("en-IN")}
            </h2>
          </div>

          <div className="expense-summary-card">
            <div className="expense-summary-icon">
              <Wallet size={22} />
            </div>
            <span>Remaining Budget</span>
            <h2>
              ₹{summary.remainingBudget.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        {summary.overBudget && (
          <div className="expense-budget-warning">
            You have exceeded your trip budget!
          </div>
        )}

        {showForm && (
          <form className="expense-form" onSubmit={handleSubmit}>
            <h2>
              {editingId ? "Edit Expense" : "Add New Expense"}
            </h2>

            <div className="expense-form-grid">
              <div className="expense-field">
                <label>Expense Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Example: Hotel booking"
                  value={form.title}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="expense-field">
                <label>Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-field">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={form.amount}
                  onChange={handleChange}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="expense-field">
                <label>Expense Date</label>
                <input
                  type="date"
                  name="expenseDate"
                  value={form.expenseDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="expense-field expense-notes-field">
                <label>Notes</label>
                <textarea
                  name="notes"
                  placeholder="Add some details..."
                  value={form.notes}
                  onChange={handleChange}
                  maxLength={500}
                  rows="3"
                />
              </div>
            </div>

            <div className="expense-form-actions">
              <button
                type="button"
                className="expense-cancel-button"
                onClick={cancelForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="expense-save-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Expense"
                  : "Save Expense"}
              </button>
            </div>
          </form>
        )}

        <div className="expense-list-section">
          <div className="expense-list-heading">
            <div>
              <h2>Expense History</h2>
              <p>{summary.totalExpenses} expenses recorded</p>
            </div>
          </div>

          {expenses.length === 0 ? (
            <div className="expense-empty-state">
              <Wallet size={38} />
              <h3>No expenses added yet</h3>
              <p>
                Start tracking your travel spending by adding your
                first expense.
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="add-expense-button"
              >
                <Plus size={17} />
                Add First Expense
              </button>
            </div>
          ) : (
            <div className="expense-list">
              {expenses.map((expense) => (
                <div className="expense-item" key={expense._id}>
                  <div className="expense-item-details">
                    <div className="expense-category-icon">
                      <Wallet size={20} />
                    </div>

                    <div>
                      <h3>{expense.title}</h3>
                      <p>
                        {expense.category} ·{" "}
                        {new Date(expense.expenseDate).toLocaleDateString(
                          "en-IN"
                        )}
                      </p>
                      {expense.notes && (
                        <span>{expense.notes}</span>
                      )}
                    </div>
                  </div>

                  <div className="expense-item-right">
                    <strong>
                      ₹{Number(expense.amount).toLocaleString("en-IN")}
                    </strong>

                    <div className="expense-item-actions">
                      <button
                        onClick={() => handleEdit(expense)}
                        title="Edit expense"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(expense._id)}
                        title="Delete expense"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default TripExpenses;
