import React from "react";
import { motion } from "framer-motion";
import "../styles/Experience.css";

const experiences = [
  {
    title: "Full Stack Web Development Intern",
    company: "Internship Studio",
    duration: "June 2026 - July 2026",
    description:
      "Developed responsive React applications, integrated backend APIs and worked with MySQL database."
  },
  {
    title: "UI/UX Design Intern",
    company: "Janitri",
    duration: "2026",
    description:
      "Designed healthcare dashboard interfaces focusing on accessibility and user experience."
  },
  {
    title: "Frontend Developer",
    company: "Personal Projects",
    duration: "2025 - Present",
    description:
      "Built responsive websites using React, CSS and JavaScript with modern UI principles."
  }
];

function Experience() {
  return (
    <section className="experience" id="experience">

      <div className="section-title">
        <h5>EXPERIENCE</h5>
        <h2>My Journey</h2>
      </div>

      <div className="timeline">

        {experiences.map((item, index) => (

          <motion.div
            className="timeline-item"
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <div className="timeline-dot"></div>

            <div className="timeline-card">

              <span>{item.duration}</span>

              <h3>{item.title}</h3>

              <h4>{item.company}</h4>

              <p>{item.description}</p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Experience;