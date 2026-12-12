
import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="main-navbar">
      <div className="navbar-content">
        <div className="navbar-logo">
          <img src="/images/logo.png" alt="Osumare Logo" />
        </div>

        <a href="#contact" className="navbar-contact">
          Contact us
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
