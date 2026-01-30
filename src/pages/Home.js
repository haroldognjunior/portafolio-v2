import React from "react";
import { Link } from "react-router-dom";
import Typewriter from "typewriter-effect";
import "./Home.css";

function Home() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__content section">
        <p className="hero__greet">Hi, I'm</p>
        <h1 className="hero__name">Júnior Nogueira</h1>
        <p className="hero__role">
          <Typewriter
            options={{
              strings: ["Senior Full Stack Developer", "Frontend Lead", "React · Angular · Node.js"],
              autoStart: true,
              loop: true,
              deleteSpeed: 40,
            }}
          />
        </p>
        <p className="hero__tagline">
          6+ years building and scaling web platforms for insurance, fintech & e-commerce across LATAM and the US.
        </p>
        <div className="hero__cta">
          <Link to="/projects" className="btn btn--primary">
            View projects
          </Link>
          <Link to="/resume" className="btn btn--outline">
            Resume
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
