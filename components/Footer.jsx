"use client";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container mx-auto px-6">
        <div className="footer-top">
          <div className="lg:col-span-1">
            <span className="footer-logo">Society</span>
            <p className="footer-desc">
              The premier platform for discovering and booking the world's most exclusive premium events.
            </p>
          </div>

          <div className="lg:col-span-1">
            <h4 className="footer-column-title">Events</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Upcoming</a></li>
              <li><a href="#" className="footer-link">Categories</a></li>
              <li><a href="#" className="footer-link">Locations</a></li>
              <li><a href="#" className="footer-link">Calendar</a></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="footer-column-title">Society</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Our Story</a></li>
              <li><a href="#" className="footer-link">Members</a></li>
              <li><a href="#" className="footer-link">Partner with us</a></li>
              <li><a href="#" className="footer-link">Press</a></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="footer-column-title">Help</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">FAQ</a></li>
              <li><a href="#" className="footer-link">Support</a></li>
              <li><a href="#" className="footer-link">Terms of Service</a></li>
              <li><a href="#" className="footer-link">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Society Event Booking. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
