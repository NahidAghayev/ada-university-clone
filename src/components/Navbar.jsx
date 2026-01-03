import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../assets/images/logo.svg";
import "../styles/Navbar.css";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false); // mobile menu open/close
  const [openDropdown, setOpenDropdown] = useState(null); // mobile dropdown

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
    if (isOpen) {
      setOpenDropdown(null); // Reset dropdowns when closing menu
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    setOpenDropdown(null); // Also reset dropdowns
  };

  const handleDropdownToggle = (dropdownName) => {
    // Only allow dropdown toggle on mobile
    if (window.innerWidth <= 992) {
      setOpenDropdown((prev) => (prev === dropdownName ? null : dropdownName));
    }
  };

  // Lock scroll when menu is open & reset on desktop resize
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const handleResize = () => {
      if (window.innerWidth > 992) {
        setIsOpen(false);
        setOpenDropdown(null); // Reset on resize to desktop
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  return (
    <nav className="navbar">
      <NavLink to="/">
        <img src={logo} alt="ADA Logo" />
      </NavLink>

      {/* Hamburger button (mobile only via CSS) */}
      <button
        type="button"
        className={`hamburger ${isOpen ? "is-active" : ""}`}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`navbar-list ${isOpen ? "open" : ""}`}>
        {/* ABOUT */}
        <li>
          <div
            className="dropdown-header"
            onClick={() => handleDropdownToggle("about")}
          >
            <span className="about-span">About</span>
            <i
              className={`fa-solid fa-chevron-down dropdown-arrow ${
                openDropdown === "about" ? "open" : ""
              }`}
            />
          </div>
          <ul
            className={`about-list ${openDropdown === "about" ? "open" : ""}`}
            onClick={closeMenu}
          >
            <li>
              <NavLink to="/about/ada-university">ADA University</NavLink>
            </li>
            <li>
              <NavLink to="/about/italy-azerbaijan-university">
                Italy Azerbaijan Unversity
              </NavLink>
            </li>
          </ul>
        </li>

        {/* SCHOOLS */}
        <li>
          <div
            className="dropdown-header"
            onClick={() => handleDropdownToggle("schools")}
          >
            <span className="schools-span">Schools</span>
            <i
              className={`fa-solid fa-chevron-down dropdown-arrow ${
                openDropdown === "schools" ? "open" : ""
              }`}
            />
          </div>
          <ul
            className={`schools-list ${
              openDropdown === "schools" ? "open" : ""
            }`}
            onClick={closeMenu}
          >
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

        {/* PROGRAMS */}
        <li>
          <div
            className="dropdown-header"
            onClick={() => handleDropdownToggle("programs")}
          >
            <span className="programs-span">Programs</span>
            <i
              className={`fa-solid fa-chevron-down dropdown-arrow ${
                openDropdown === "programs" ? "open" : ""
              }`}
            />
          </div>
          <ul
            className={`programs-list ${
              openDropdown === "programs" ? "open" : ""
            }`}
            onClick={closeMenu}
          >
            <li>
              <NavLink to="/programs/undergraduate">Undergraduate</NavLink>
            </li>
            <li>
              <NavLink to="/programs/graduate">Graduate</NavLink>
            </li>
          </ul>
        </li>

        {/* SIMPLE LINKS */}
        <li>
          <NavLink to="/events" onClick={closeMenu}>
            Events
          </NavLink>
        </li>
        <li>
          <NavLink to="/news" onClick={closeMenu}>
            News
          </NavLink>
        </li>

        {/* THEME SWITCH */}
        <li>
          <label className="switch">
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={toggleTheme}
            />
            <span className="slider" />
          </label>
        </li>
      </ul>
    </nav>
  );
}
