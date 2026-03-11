import React from "react";
import "../assets/artist/css/footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / About */}
        <div className="footer-section">
          <h2 className="logo">MyWebsite</h2>
          <p>
            Discover music, artists and trending songs all in one place.
            Enjoy the vibe 🎵
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/">Artists</a></li>
            <li><a href="/">Trending</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://www.facebook.com">Facebook</a>
            <a href="https://www.instagram.com">Instagram</a>
            <a href="https://www.linkedin.com">LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} MyWebsite | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;