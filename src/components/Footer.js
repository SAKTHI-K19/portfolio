import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-logo">
        &lt;/&gt; <span>Sakthi.</span>
      </div>

      <p className="footer-text">
        Building modern, responsive and scalable web applications.
      </p>

      <div className="footer-social">

        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/yourprofile"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:yourmail@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <div className="footer-bottom">
        Made with  <FaHeart className="heart" />  by <strong>Sakthi</strong>
      </div>

    </footer>
  );
}

export default Footer;