import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>MyWebsite</h3>
        <p>© {new Date().getFullYear()} All Rights Reserved</p>
        <div className="social-links">
          <a href="https://www.facebook.com">Facebook</a>
          <a href="https://www.instagram.com">Instagram</a>
          <a href="https://www.linkedin.com">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;