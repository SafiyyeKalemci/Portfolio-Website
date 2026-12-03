import React from "react";
import "./Project.css";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { trackSpotlight } from "../utils/spotlight";

// Large cards at the top of the section
const featured = [
  {
    badge: "Computer vision · Team captain",
    badgeTone: "violet",
    title: "TEKNOFEST AI in Aviation Competition",
    description:
      "Led a 4-person team in the Artificial Intelligence in Aviation competition. We built a FastAPI service that processes 7.5 FPS UAV frames and returns detection, position and matching results as one JSON response. I developed the image matching task: DINOv2 descriptors refined with ALIKED + LightGlue, XoFTR for RGB–thermal matching, and a confidence score that rejects weak matches.",
    tags: ["Python", "FastAPI", "DINOv2", "LightGlue", "XoFTR"],
    status: "Reached the online simulation stage · 2026",
    links: [
      { label: "GitHub", href: "https://github.com/SafiyyeKalemci/Vision", github: true },
    ],
  },
  {
    badge: "Research · TÜBİTAK 2209-A",
    badgeTone: "lantern",
    title: "HyperCrypt",
    description:
      "Algorithmic modeling of multiplicative hyperrings. A web platform that verifies hyperring axioms by brute force, generates Cayley tables and analyzes infinite sets symbolically. Presented at the 12th International IWW Conference; patent and paper applications are in progress.",
    tags: ["Java", "Spring Boot", "REST API", "JUnit 5", "Docker"],
    links: [
      { label: "GitHub", href: "https://github.com/SafiyyeKalemci/HyperCrypt", github: true },
      { label: "Live demo", href: "https://hypercrypt.netlify.app/" },
    ],
  },
  {
    badge: "TEKNOFEST Rocket · B4",
    badgeTone: "violet",
    title: "RoketSIM",
    description:
      "A rocket flight simulation software developed with our competition team. I implemented the Atmosphere Module and co-authored the Critical Design Report.",
    tags: ["C++", "Simulation", "Physics modeling"],
    status: "In development · 2025–2027",
    links: [],
  },
  {
    badge: "Graduation project",
    badgeTone: "outline",
    title: "Explainable biogas forecasting",
    description:
      "An explainable hybrid machine learning model that forecasts biogas yield in anaerobic digestion reactors, built as a decision support system. I lead the data and methods side: time-series literature, dataset selection and tooling.",
    tags: ["Python", "Time series", "Deep learning", "XAI"],
    status: "In progress · 2026–2027",
    links: [],
    dashed: true,
  },
];

// Smaller projects listed as rows
const more = [
  {
    title: "User Management Panel",
    description: "Role-based auth, Swagger APIs, Excel/CSV export and a Chart.js dashboard.",
    tags: "C# · ASP.NET Core MVC · EF Core · SQL Server",
    href: "https://github.com/SafiyyeKalemci/User_Management_Panel",
  },
  {
    title: "Hospital Management System",
    description: "REST backend for clinics, doctors, patients and appointments.",
    tags: "Java · Spring Boot · JPA/Hibernate · MySQL",
    href: "https://github.com/SafiyyeKalemci/HospitalManagementSystem",
  },
  {
    title: "MovieReview",
    description: "Movie listing and review management with a relational database.",
    tags: "PHP · MySQL",
    href: "https://github.com/SafiyyeKalemci/MovieReview",
  },
  {
    title: "Snake Game",
    description: "Desktop game with a game loop, collision detection and scoring.",
    tags: "Java · Swing",
    href: "https://github.com/SafiyyeKalemci/Snake-Game",
  },
];

function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card spotlight ${project.dashed ? "is-dashed" : ""}`}
      onMouseMove={trackSpotlight}
      data-aos="fade-up"
      data-aos-delay={index * 80}
    >
      <span className={`project-badge tone-${project.badgeTone}`}>{project.badge}</span>
      <h3>{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <ul className="project-tags" aria-label="Technologies">
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-footer">
        {project.status && <span className="project-status">{project.status}</span>}
        {project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.github && <FaGithub aria-hidden="true" />}
                {l.label}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <p className="section-eyebrow">01 / selected work</p>
        <h2 className="section-title">
          Things I've built<span className="accent">.</span>
        </h2>

        <div className="projects-grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <h3 className="more-title" data-aos="fade-up">More projects</h3>
        <ul className="more-list">
          {more.map((p) => (
            <li key={p.title} data-aos="fade-up">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="more-row">
                <span className="more-name">{p.title}</span>
                <span className="more-desc">{p.description}</span>
                <span className="more-tags">
                  {p.tags.split(" · ").map((t, i) => (
                    <React.Fragment key={t}>
                      {i > 0 && " · "}
                      <span className="nowrap">{t}</span>
                    </React.Fragment>
                  ))}
                </span>
                <FiArrowUpRight className="more-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://github.com/SafiyyeKalemci"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost projects-all"
        >
          <FaGithub aria-hidden="true" /> See everything on GitHub
        </a>
      </div>
    </section>
  );
}

export default Projects;
