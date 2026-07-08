import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt
} from "react-icons/fa";

import "../styles/Projects.css";

import portfolio from "../assets/images/project3.png";
import complaint from "../assets/images/project2.png";
import weather from "../assets/images/project1.png";

const projects = [
  {
    title: "Personal Portfolio",
    image: portfolio,
    description:
      "Modern responsive portfolio built with React, CSS and Framer Motion.",
    tech: ["React", "CSS", "Framer Motion"],
    github: "#",
    live: "#"
  },
  {
    title: "Digital Complaint Register",
    image: complaint,
    description:
      "Complaint management system with user authentication and MySQL database.",
    tech: ["Java", "MySQL", "JDBC"],
    github: "#",
    live: "#"
  },
  {
    title: "Weather App",
    image: weather,
    description:
      "Weather application using OpenWeather API with responsive UI.",
    tech: ["React", "API", "CSS"],
    github: "#",
    live: "#"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-title">
        <h5>MY PROJECTS</h5>
        <h2>Featured Work</h2>
      </div>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <img
              src={project.image}
              alt={project.title}
            />

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}

              </div>

              <div className="project-buttons">

                <a href={project.github}>
                  <FaGithub />
                  GitHub
                </a>

                <a href={project.live}>
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Projects;