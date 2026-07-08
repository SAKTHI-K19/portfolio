import React from "react";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaCode,
  FaLaptopCode,
  FaAward,
} from "react-icons/fa";

import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="section-title">
        <h5>ABOUT ME</h5>
        <h2>Who I Am</h2>
      </div>

      <div className="about-container">

        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <p>
            I am an enthusiastic Information Technology student with a passion
            for designing and developing modern web applications. I enjoy
            transforming ideas into responsive, user-friendly, and visually
            appealing websites.
          </p>

          <p>
            My interests include Full Stack Web Development, UI/UX Design,
            Java Programming, React.js, Node.js, Express.js and MySQL. I love
            learning new technologies and continuously improving my skills.
          </p>

          <div className="about-buttons">
            <a href="#projects" className="about-btn">
              View Projects
            </a>

            <a href="#contact" className="about-btn-outline">
              Hire Me
            </a>
          </div>

        </motion.div>

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div className="about-card">
            <FaUserGraduate />
            <h4>Education</h4>
            <p>B.Tech Information Technology</p>
          </div>

          <div className="about-card">
            <FaLaptopCode />
            <h4>Experience</h4>
            <p>Frontend & Full Stack Projects</p>
          </div>

          <div className="about-card">
            <FaCode />
            <h4>Skills</h4>
            <p>React • Java • Node • MySQL</p>
          </div>

          <div className="about-card">
            <FaAward />
            <h4>Goal</h4>
            <p>Become a Professional Full Stack Developer</p>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;