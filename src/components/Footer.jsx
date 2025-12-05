import logo from "../assets/images/logo-white.svg";
import "../styles/Footer.css";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section footer-brand">
          <NavLink to="/">
            <img src={logo} alt="ADA Logo" className="footer-logo" />
          </NavLink>
          <h3 className="footer-social-title">Connect With Us</h3>
          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-telegram"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">About Us</h3>
          <ul className="footer-links">
            <li>
              <NavLink to="/about/ada-university">ADA University</NavLink>
            </li>
            <li>
              <NavLink to="/about/campus">Campus</NavLink>
            </li>
            <li>
              <NavLink to="/admissions">Admissions</NavLink>
            </li>
            <li>
              <NavLink to="/student-life">Student Life</NavLink>
            </li>
            <li>
              <NavLink to="/career">Career@ADA</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <NavLink to="/washington-center">
                Washington Center of ADA University
              </NavLink>
            </li>
            <li>
              <NavLink to="/giving">Giving to ADA</NavLink>
            </li>
            <li>
              <NavLink to="/institute">
                Institute for Development and Diplomacy
              </NavLink>
            </li>
            <li>
              <NavLink to="/library">ADA University Library</NavLink>
            </li>
            <li>
              <NavLink to="/myada">MyADA</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact Us</h3>
          <ul className="footer-contact">
            <li>
              <a href="mailto:info@ada.edu.az">info@ada.edu.az</a>
            </li>
            <li>
              <a href="tel:+994124373235">(+994 12) 437 32 35</a>
            </li>
            <li>
              <a href="tel:+994124373236">(+994 12) 437 32 36</a>
            </li>
            <li className="footer-address">
              Ahmadbey Aghaoghlu str. 61,
              <br />
              Baku, Azerbaijan, AZ1008
            </li>
          </ul>
          <NavLink to="/apply" className="footer-apply-btn">
            Apply Now
          </NavLink>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 ADA. All rights reserved.</p>
      </div>
    </footer>
  );
}
