
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { MailCheck, CheckCircle, XCircle, LoaderCircle } from "lucide-react";
import "./Auth.css";

const API = "http://localhost:5000/api";

function VerifyEmail() {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState(
    "Please wait while we verify your email address..."
  );

  useEffect(() => {
    const verifyAccount = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setStatus("error");
        setMessage("Verification link is invalid or missing.");
        return;
      }

      try {
        const response = await axios.get(
          `${API}/auth/verify-email`,
          {
            params: { token },
          }
        );

        setStatus("success");
        setMessage(
          response.data.message ||
            "Your email has been verified successfully!"
        );
      } catch (error) {
        setStatus("error");
        setMessage(
          error.response?.data?.message ||
            "Email verification failed. Your link may have expired."
        );
      }
    };

    verifyAccount();
  }, [searchParams]);

  return (
    <div className="auth-page">
      <div className="verify-container">

        <div className="verify-icon">

          {status === "loading" && (
            <LoaderCircle size={48} className="verify-spinner" />
          )}

          {status === "success" && (
            <CheckCircle size={55} color="#278448" />
          )}

          {status === "error" && (
            <XCircle size={55} color="#cf4545" />
          )}

        </div>

        <p className="auth-welcome">PACKGO ACCOUNT</p>

        <h2>
          {status === "loading" && "Verifying Email"}
          {status === "success" && "Email Verified!"}
          {status === "error" && "Verification Failed"}
        </h2>

        <p className="verify-message">{message}</p>

        {status === "success" && (
          <>
            <p className="verify-extra">
              Your PackGo account is now ready.
              You can log in and start planning your trips.
            </p>

            <Link to="/login" className="verify-btn">
              Continue to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <Link to="/register" className="verify-btn">
            Back to Registration
          </Link>
        )}

        {status === "loading" && (
          <MailCheck size={22} color="#39745c" />
        )}

      </div>
    </div>
  );
}

export default VerifyEmail;
