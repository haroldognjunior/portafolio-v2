import React from "react";
import { Link } from "react-router-dom";
import projectsData from "../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <section className="projects section">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">A selection of recent work</p>
      <div className="projects__grid">
        {projectsData.map((project, index) => (
          <article key={index} className="project-card">
            <div className="project-card__image-wrap">
              <img
                src={project.imgPath}
                alt={project.title}
                className="project-card__image"
              />
            </div>
            <div className="project-card__body">
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__links">
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    Demo
                  </a>
                )}
                {project.ghLink ? (
                  <a
                    href={project.ghLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    GitHub
                  </a>
                ) : (
                  <span className="project-card__link project-card__link--muted">Private</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        <Link to="/" className="accent" style={{ fontWeight: 600 }}>
          ← Back to home
        </Link>
      </p>
    </section>
  );
}

export default Projects;
