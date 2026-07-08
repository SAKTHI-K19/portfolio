import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload
} from "react-icons/fa";
import "../styles/Hero.css";
import profile from "../assets/images/profile.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* Left */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <span className="hero-tag">
            Welcome to my Portfolio
          </span>

          <h3>Hello, I'm</h3>

          <h1>
            Sakthi <span>.</span>
          </h1>

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "React Developer",
              2000,
              "UI/UX Designer",
              2000,
              "Java Developer",
              2000,
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="typing"
          />

          <p>
            Passionate Information Technology student dedicated to building
            modern web applications with React, Node.js, Express and MySQL.
            I enjoy creating attractive user interfaces and solving
            real-world problems through technology.
          </p>

          <div className="hero-buttons">

            <a href="/resume.pdf" className="btn-primary">
              <FaDownload />
              Download CV
            </a>

            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>

          </div>

          <div className="hero-social">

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

        </motion.div>

        {/* Right */}

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="profile-ring">

            <img
              src={profile}
              alt="Profile"
            />

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;