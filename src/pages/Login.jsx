
import { useState } from "react";
import { Link, useNavigate,useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    setLoading(true);

    await login(
      formData.email.trim(),
      formData.password
    );

    const redirectTo = location.state?.from;

    const destination =
      location.state?.destination ||
      redirectTo?.state?.destination;

    if (
      redirectTo &&
      typeof redirectTo === "object" &&
      redirectTo.pathname
    ) {
      navigate(redirectTo.pathname, {
        state: {
          destination,
        },
        replace: true,
      });
    } else {
      navigate(
        typeof redirectTo === "string"
          ? redirectTo
          : "/dashboard",
        { replace: true }
      );
    }

  } catch (err) {
    setError(
      err.response?.data?.message ||
        "Login failed. Please check your credentials."
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-left">
          <span className="auth-logo">PackGo.</span>

          <div className="auth-left-content">
            <p className="auth-tagline">WELCOME BACK</p>

            <h1>
              Your next
              <br />
              adventure awaits.
            </h1>

            <p>
              Log in to continue planning your journeys
              and discovering beautiful destinations.
            </p>
          </div>

          <div className="auth-left-footer">
            Explore more. Travel better.
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">

            <p className="auth-welcome">WELCOME TO PACKGO</p>

            <h2>Login</h2>

            <p className="auth-subtitle">
              Enter your account details to continue.
            </p>

            {error && (
              <div className="auth-message auth-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="auth-input-group">
                <label>Email Address</label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label>Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <div className="forgot-password-row">
                  <Link to="/forgot-password">
                    Forgot Password?
                  </Link>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>

            <p className="auth-switch">
              Don't have an account?{" "}
              <Link to="/register">Create Account</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
