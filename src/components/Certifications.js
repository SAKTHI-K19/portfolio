import React from "react";
import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Certifications.css";

const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Internship Studio",
    year: "2026",
    link: "#"
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    year: "2026",
    link: "#"
  },
  {
    title: "React Development",
    issuer: "Udemy",
    year: "2025",
    link: "#"
  },
  {
    title: "UI/UX Design",
    issuer: "Janitri",
    year: "2026",
    link: "#"
  },
  {
    title: "SQL & Database",
    issuer: "Oracle Academy",
    year: "2025",
    link: "#"
  },
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    year: "2025",
    link: "#"
  }
];

function Certifications() {
  return (
    <section id="certifications" className="certifications">

      <div className="section-title">
        <h5>CERTIFICATIONS</h5>
        <h2>My Achievements</h2>
      </div>

      <div className="certificate-grid">

        {certificates.map((item, index) => (

          <motion.div
            key={index}
            className="certificate-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, delay: index * .1 }}
            viewport={{ once: true }}
          >

            <div className="certificate-icon">
              <FaCertificate />
            </div>

            <h3>{item.title}</h3>

            <p>{item.issuer}</p>

            <span>{item.year}</span>

            <a href={item.link}>
              View Certificate
              <FaExternalLinkAlt />
            </a>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Certifications;