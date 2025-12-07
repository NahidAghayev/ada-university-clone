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
              href="https://www.facebook.com/ADAUniversity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a
              href="https://www.youtube.com/channel/UCsFJ476U5LQxeq1ctM6smAQ"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a
              href="https://twitter.com/adauniversity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a
              href="https://www.instagram.com/ada.university/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://www.linkedin.com/school/ada-university-official/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://t.me/ADAUniversityOfficial"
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
              <NavLink
                to="https://www.ada.edu.az/en/about/campus"
                target="_blank"
              >
                Campus
              </NavLink>
            </li>
            <li>
              <NavLink
                to="https://ada.edu.az/en/admission/find-your-program"
                target="_blank"
              >
                Admissions
              </NavLink>
            </li>
            <li>
              <NavLink
                to="https://www.ada.edu.az/en/experience/student-life"
                target="_blank"
              >
                Student Life
              </NavLink>
            </li>
            <li>
              <NavLink to="https://www.ada.edu.az/en/jobs" target="_blank">
                Career@ADA
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li>
              <a href="https://adawdc.org/" target="_blank">
                Washington Center of ADA University
              </a>
            </li>
            <li>
              <a href="https://adafund.az/" target="_blank">
                Giving to ADA
              </a>
            </li>
            <li>
              <a href="https://idd.az/" target="_blank">
                Institute for Development and Diplomacy
              </a>
            </li>
            <li>
              <a href="http://lib.ada.edu.az/" target="_blank">
                ADA University Library
              </a>
            </li>
            <li>
              <a
                href="https://experience.elluciancloud.ie/au433700/"
                target="_blank"
              >
                MyADA
              </a>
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

          <a
            className="footer-apply-btn"
            href="https://www.ada.edu.az/en/apply/"
            target="_blank"
          >
            Apply Now
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 ADA. All rights reserved.</p>
      </div>
    </footer>
  );
}
