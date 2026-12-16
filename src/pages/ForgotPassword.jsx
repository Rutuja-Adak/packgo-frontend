
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { Mail, ArrowLeft, Send } from "lucide-react";
import "./Auth.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await api.post(
        "/auth/forgot-password",
        { email: email.trim() }
      );

      setMessage(response.data.message);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send the reset link. Please try again."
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
            <h1>Forgot Your Password?</h1>
            <p>
              Don't worry! It happens. Enter your registered email address
              and we'll help you get back to your journey.
            </p>
          </div>

          <div className="auth-left-footer">
            Explore more. Travel better.
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-wrapper">
            <Link to="/login" className="auth-back-link">
              <ArrowLeft size={17} />
              Back to Login
            </Link>

            <div className="auth-heading">
              <div className="auth-icon">
                <Mail size={25} />
              </div>

              <h2>Reset Password</h2>
              <br />
              <p>Enter your email to receive a password reset link.</p>
            </div>

            {message && (
              <div className="auth-success">{message}</div>
            )}

            {error && (
              <div className="auth-error">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="auth-input-group">
                <br />
                <label>Email Address</label>
                <br />

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Reset Link"}
                {!loading && <Send size={17} />}
              </button>
            </form>

            <div className="auth-switch">
              Remember your password? <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
