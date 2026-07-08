import React, { useState } from "react";
import { Link } from "react-scroll";
import {
  FaCode,
  FaMoon,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
          <FaCode className="logo-icon" />
          <span>Sakthi</span>
        </div>

        {/* Navigation */}
        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li>
            <Link
              to="hero"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="skills"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </Link>
          </li>

          <li>
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </Link>
          </li>

          <li>
            <Link
              to="certifications"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Certificates
            </Link>
          </li>

          <li>
            <Link
              to="experience"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Experience
            </Link>
          </li>

          <li>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right Side */}
        <div className="nav-buttons">

          <button className="theme-btn" type="button">
            <FaMoon />
          </button>

          <a
            href="/resume.pdf"
            className="cv-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload />
            <span>Download CV</span>
          </a>

        </div>

        {/* Mobile Menu */}
        <div
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;