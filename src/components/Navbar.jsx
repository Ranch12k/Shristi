import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
function Navbar() { 
  return (
    <nav className="navbar">
      <div className="logo"><img src={logo} alt="Logo" /></div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login" className="btn">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;