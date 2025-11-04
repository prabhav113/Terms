import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      {/* Left Section - Logo */}
      <div className="logo">
        <span className="logo-icon">▢</span>
        <span className="logo-text">ebex</span>
        <sup>™</sup>
      </div>

      {/* Middle Section - Navigation */}
      <nav className="nav-links">
        <a href="#">Features</a>
        <a href="#">Examples</a>
        <a href="#">Pricing</a>
        <a href="#">How it works</a>
      </nav>

      {/* Right Section - Language and Buttons */}
      <div className="right-section">
        <div className="language">
          <span className="globe">🌐</span>
          <span>English</span>
        </div>
        <button className="login-btn">Log In</button>
        <button className="register-btn">Registration</button>
      </div>
    </header>
  );
}

