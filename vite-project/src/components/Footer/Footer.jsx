import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-left">
          <div className="footer-logo">
            <div className="logo-box"></div>
            <span className="logo-text">ebex</span>
            <sup>™</sup>
          </div>
          <div className="footer-socials">
            <a href="#" className="social-link">
              <FaInstagram className="social-icon" />
              Instagram
            </a>
            <a href="#" className="social-link">
              <FaFacebookF className="social-icon" />
              Facebook
            </a>
          </div>
        </div>

        <div className="footer-menu">
          <a href="#">Features</a>
          <a href="#">Examples</a>
          <a href="#">Pricing</a>
          <a href="#">How it works</a>
          <a href="#">Contact us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2020 DIGITAL BUSINESS CARDS</p>
        <p>
          Design & Development{" "}
          <span className="dev-name">Bex-IT Digital Solutions</span>
        </p>
      </div>
    </footer>
  );
}

