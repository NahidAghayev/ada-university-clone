import { Route, Routes, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.svg";
import "../styles/Navbar.css";

export default function Navbar() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/">
          <img src={logo} alt="ADA Logo" />
        </NavLink>
        <ul className="navbar-list">
          <li>
            <span className="about-span">About</span>
            <i class="fa-solid fa-chevron-down"></i>
            <ul className="about-list">
              <li>
                <NavLink to="/about/ada-university">ADA University</NavLink>{" "}
              </li>
              <li>
                <NavLink to="/about/italy-azerbaijan-university">
                  Italy Azerbaijan Unversity
                </NavLink>
              </li>
            </ul>
          </li>
          <li>
            <span className="schools-span">Schools</span>
            <i class="fa-solid fa-chevron-down"></i>
            <ul className="schools-list">
              <li>
                <NavLink to="/schools/sb">School of Business</NavLink>
              </li>
              <li>
                <NavLink to="/schools/site">
                  School of IT and Engineering
                </NavLink>
              </li>
            </ul>
          </li>
          <li>
            <span className="programs-span">Programs</span>
            <i class="fa-solid fa-chevron-down"></i>
            <ul className="programs-list">
              <li>
                <NavLink to="/programs/undergraduate">Undergraduate</NavLink>
              </li>
              <li>
                <NavLink to="/programs/graduate">Graduate</NavLink>
              </li>
            </ul>
          </li>
          <li>
            <NavLink to="/events">Events</NavLink>
          </li>
          <li>
            <NavLink to="/news">News</NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
