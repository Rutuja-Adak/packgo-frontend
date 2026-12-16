
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  MapPin,
  Plane,
  Hotel,
  Wallet,
  UserRound,
  Plus,
  ArrowUpRight,
  Compass,
  CalendarDays,
} from "lucide-react";
import "./Dashboard.css";

const API = "http://localhost:5000/api";

function Dashboard() {
  const { user, token } = useAuth();

  const [trips, setTrips] = useState([]);
  const [hotelBookings, setHotelBookings] = useState([]);
  const [flightBookings, setFlightBookings] = useState([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [statsLoading, setStatsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) {
        setStatsLoading(false);
        return;
      }

      try {
        setStatsLoading(true);

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [tripsResponse, hotelsResponse, flightsResponse] =
          await Promise.all([
            fetch(`${API}/trips`, { headers }),
            fetch(`${API}/bookings/my-bookings`, { headers }),
            fetch(`${API}/flight-bookings/my-bookings`, { headers }),
          ]);

        if (
          !tripsResponse.ok ||
          !hotelsResponse.ok ||
          !flightsResponse.ok
        ) {
          throw new Error("Unable to fetch dashboard information.");
        }

        const tripsData = await tripsResponse.json();
        const hotelsData = await hotelsResponse.json();
        const flightsData = await flightsResponse.json();

        const myTrips = tripsData.trips || [];
        const myHotelBookings = hotelsData.bookings || [];
        const myFlightBookings = flightsData.bookings || [];

        setTrips(myTrips);
        setHotelBookings(myHotelBookings);
        setFlightBookings(myFlightBookings);

        const expenseResponses = await Promise.all(
          myTrips.map((trip) =>
            fetch(`${API}/expenses/trip/${trip._id}`, { headers })
          )
        );

        let expenseTotal = 0;

        for (const response of expenseResponses) {
          if (response.ok) {
            const expenseData = await response.json();
            expenseTotal += Number(expenseData.totalSpent || 0);
          }
        }

        setTotalExpenses(expenseTotal);
      } catch (error) {
        console.error("Dashboard data error:", error);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchDashboardData();
  }, [token]);

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const formatTripDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const totalBookings =
    hotelBookings.length + flightBookings.length;

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-IN");

  return (
    <div className="dashboard-page">
      <main className="dashboard-main" id="overview">

        {/* TOP BAR */}
        <header className="dashboard-topbar">
          <div>
            <p className="dashboard-date">
              <CalendarDays size={15} />
              {today}
            </p>
          </div>

          <div className="dashboard-user">
            <div className="dashboard-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <strong>{user?.name || "Traveller"}</strong>
              <span>My Account</span>
            </div>
          </div>
        </header>

        {/* WELCOME SECTION */}
        <section className="dashboard-welcome">
          <div className="welcome-content">
            <p className="welcome-tag">YOUR TRAVEL SPACE</p>

            <h1>
              Welcome back, {user?.name?.split(" ")[0] || "Traveller"}!
            </h1>

            <p>
              Every journey begins with a plan. Where would you
              like to go next?
            </p>

            <a href="#quick-actions" className="welcome-button">
              Explore Quick Actions
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="welcome-decoration">
            <Compass size={115} strokeWidth={0.8} />
            <span>EXPLORE THE WORLD</span>
          </div>
        </section>

        {/* QUICK STATS */}
        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon green">
              <MapPin size={21} />
            </div>

            <div>
              <p>My Trips</p>
              <h3>{statsLoading ? "..." : trips.length}</h3>
              <span>Trips planned</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <Plane size={21} />
            </div>

            <div>
              <p>Bookings</p>
              <h3>{statsLoading ? "..." : totalBookings}</h3>
              <span>Total bookings</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Wallet size={21} />
            </div>

            <div>
              <p>Expenses</p>
              <h3>
                {statsLoading
                  ? "..."
                  : `₹${formatAmount(totalExpenses)}`}
              </h3>
              <span>Total recorded</span>
            </div>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="dashboard-section" id="quick-actions">
          <div className="section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Start your next travel activity quickly.</p>
            </div>
          </div>

          <div className="quick-actions-grid">
            <Link to="/plan-trip" className="quick-action-card">
              <div className="quick-action-icon green">
                <MapPin size={22} />
              </div>

              <div>
                <h3>Plan a Trip</h3>
                <p>Create a new travel plan</p>
              </div>

              <ArrowUpRight size={18} />
            </Link>

            <Link to="/flights" className="quick-action-card">
              <div className="quick-action-icon blue">
                <Plane size={22} />
              </div>

              <div>
                <h3>Search Flights</h3>
                <p>Find your next flight</p>
              </div>

              <ArrowUpRight size={18} />
            </Link>

            <Link to="/hotels" className="quick-action-card">
              <div className="quick-action-icon orange">
                <Hotel size={22} />
              </div>

              <div>
                <h3>Find Hotels</h3>
                <p>Explore accommodation</p>
              </div>

              <ArrowUpRight size={18} />
            </Link>

            <Link to="/my-trips" className="quick-action-card">
              <div className="quick-action-icon purple">
                <Wallet size={22} />
              </div>

              <div>
                <h3>Manage Expenses</h3>
                <p>Track your travel spending</p>
              </div>

              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* MY RECENT TRIPS */}
        <section className="dashboard-section" id="my-trips">
          <div className="section-heading">
            <div>
              <h2>My Recent Trips</h2>
              <p>Manage and organize your upcoming journeys.</p>
            </div>

            <Link to="/my-trips" className="trip-count">
              View All Trips
            </Link>
          </div>

          {statsLoading ? (
            <div className="empty-trips">
              <h3>Loading your trips...</h3>
            </div>
          ) : trips.length === 0 ? (
            <div className="empty-trips">
              <div className="empty-trip-icon">
                <MapPin size={30} />
              </div>

              <h3>No trips planned yet</h3>

              <p>
                Your next adventure is waiting. Start planning
                your first trip with PackGo.
              </p>

              <Link to="/plan-trip" className="plan-trip-button">
                <Plus size={18} />
                Plan Your First Trip
              </Link>
            </div>
          ) : (
            <div className="recent-trips-grid">
              {[...trips]
                .sort(
                  (a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
                )
                .slice(0, 3)
                .map((trip) => (
                  <div className="recent-trip-card" key={trip._id}>
                    <img
                      src={
                        trip.destination?.image ||
                        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
                      }
                      alt={
                        trip.destination?.name || "Travel destination"
                      }
                      className="recent-trip-image"
                    />

                    <div className="recent-trip-content">
                      <span className="recent-trip-status">
                        {trip.status || "planned"}
                      </span>

                      <h3>
                        {trip.destination?.name || "Destination"}
                      </h3>

                      <p>
                        <CalendarDays size={15} />
                        {formatTripDate(trip.startDate)} -{" "}
                        {formatTripDate(trip.endDate)}
                      </p>

                      <p>
                        <UserRound size={15} />
                        {trip.travelers} Travellers
                      </p>

                      <p>
                        <Wallet size={15} />
                        Budget: ₹
                        {Number(trip.budget || 0).toLocaleString("en-IN")}
                      </p>

                      <Link
                        to="/my-trips"
                        className="recent-trip-button"
                      >
                        View Trip
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>

        {/* PROFILE SECTION */}
        <section className="dashboard-profile">
          <div className="profile-icon">
            <UserRound size={24} />
          </div>

          <div>
            <h3>Your PackGo Account</h3>
            <p>{user?.email || "Your registered email"}</p>
          </div>

          <span className="verified-label">
            {user?.isEmailVerified ? "Email Verified" : "Not Verified"}
          </span>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          © {new Date().getFullYear()} PackGo. Explore more. Travel better.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
