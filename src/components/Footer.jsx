
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="home-footer">
      <div className="footer-main">

        <div className="footer-brand">
          <h2><span>P</span> PackGo</h2>

          <p>
            An intentional travel companion celebrating the rich
            heritage, slow rhythms, and vivid landscapes of India.
            Discover, plan, and wander with elegance.
          </p>

          <small>
            Built with reverence for cultural exploration.
          </small>
        </div>

        <div className="footer-column">
          <h3>DISCOVER</h3>
          <Link to="/explore">All Destinations</Link>
          <Link to="/explore">Cultural Experiences</Link>
          <a href="/#how-it-works">How It Works</a>
          <Link to="/explore">Travel Tools</Link>
        </div>

        <div className="footer-column">
          <h3>JOURNEYS</h3>
          <Link to="/login">My Journeys</Link>
          <Link to="/login">Account Settings</Link>
          <Link to="/login">Help & Support</Link>
        </div>

        <div className="footer-column slow-travel">
          <h3>SLOW TRAVEL</h3>
          <p>
            "To travel is to discover that everyone is wrong
            about other countries." PackGo invites you to look
            closer, travel deeper, and respect local communities.
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 PackGo. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
