import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about section">
      <h2 className="section-title">About</h2>
      <p className="section-subtitle">Senior Full Stack Developer & Frontend Lead</p>
      <div className="about__grid">
        <div className="about__card">
          <p className="about__text">
            I'm a Brazil/Argentina-born developer based in <span className="accent">Mexico City</span>, with{" "}
            <span className="accent">6+ years</span> of experience designing, modernizing, and scaling web platforms
            for <span className="accent">insurance, fintech, and e-commerce</span> across Latin America and the US.
          </p>
        </div>
        <div className="about__card">
          <p className="about__text">
            On the frontend I build with <span className="accent">React, Angular, TypeScript, Redux</span>, Next.js and Gatsby.
            On the backend I deliver secure services with <span className="accent">Node.js / NestJS</span>, REST APIs, and SQL/NoSQL.
          </p>
        </div>
        <div className="about__card">
          <p className="about__text">
            I focus on clean architecture, performance, security (JWT, encryption), and leading cross-functional teams
            with <span className="accent">CI/CD, Docker, AWS/GCP</span>, and AI-assisted workflows.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
