import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar container-max">
      <div className="logo">
        <Link to="/"><img src={logo} alt="Logo" className="web_logo" /></Link>
        <button
          className="btn btn-sm btn-outline-light ms-2 d-lg-none"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <ul className={"nav-links" + (open ? " show" : "") }>
        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
        <li><Link to="/services" onClick={() => setOpen(false)}>Services</Link></li>
        <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
        <li><Link to="/login" className="btn-primary-custom" onClick={() => setOpen(false)}>Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;