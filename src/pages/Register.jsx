
import { useState } from "react";
import { Link, useNavigate,useLocation  } from "react-router-dom";
import axios from "axios";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import "./Auth.css";

const API = "http://localhost:5000/api";

function Register() {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(`${API}/auth/register`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      setSuccess(
        response.data.message ||
          "Registration successful! Please check your email to verify your account."
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
  navigate("/login", {
    state: {
      from: location.state?.from || null,
      destination: location.state?.destination || null,
    },
  });
}, 4000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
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
            <p className="auth-tagline">YOUR JOURNEY STARTS HERE</p>

            <h1>
              Discover the world.
              <br />
              Create your story.
            </h1>

            <p>
              Join PackGo and start planning your next
              unforgettable adventure.
            </p>
          </div>

          <div className="auth-left-footer">
            Explore more. Travel better.
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">

            <p className="auth-welcome">START YOUR JOURNEY</p>

            <h2>Create Account</h2>

            <p className="auth-subtitle">
              Sign up to start your travel experience.
            </p>

            {error && (
              <div className="auth-message auth-error">
                {error}
              </div>
            )}

            {success && (
              <div className="auth-message auth-success">
                {success}
                <br />
                Redirecting you to login...
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="auth-input-group">
                <label>Full Name</label>

                <div className="auth-input-wrapper">
                  <User size={18} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    minLength={2}
                    maxLength={50}
                    required
                  />
                </div>
              </div>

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
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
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
              </div>

              <div className="auth-input-group">
                <label>Confirm Password</label>

                <div className="auth-input-wrapper">
                  <Lock size={18} />

                  <input
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            <p className="auth-switch">
              Already have an account?{" "}
             <Link
  to="/login"
  state={{ from: location.state?.from || null }}
>
  Login
</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;
