import React from "react";
import "../styles/AnimatedBackground.css";

function AnimatedBackground() {
  return (
    <div className="animated-bg">

      <div className="grid"></div>

      <div className="gradient gradient1"></div>
      <div className="gradient gradient2"></div>

      <div className="stars">
        {[...Array(120)].map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

    </div>
  );
}

export default AnimatedBackground;