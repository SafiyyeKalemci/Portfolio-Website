import React, { useState } from "react";
import "./Skills.css";

// "usedIn" links each skill to real work, so the list is backed by evidence
const groups = [
  {
    title: "Languages",
    skills: [
      { name: "Java", usedIn: ["HyperCrypt", "Hospital Management System", "Snake Game"] },
      { name: "C#", usedIn: ["User Management Panel", "FUCHS internship"] },
      { name: "Python", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "C++", usedIn: ["RoketSIM"] },
      { name: "SQL", usedIn: ["User Management Panel", "Hospital Management System", "MovieReview"] },
      { name: "JavaScript", usedIn: ["HyperCrypt", "Hospital Management System", "IAU internship"] },
      { name: "PHP", usedIn: ["MovieReview", "IAU internship"] },
      { name: "HTML / CSS", usedIn: ["HyperCrypt", "Hospital Management System", "IAU internships"] },
    ],
  },
  {
    title: "Backend and frameworks",
    skills: [
      { name: "Spring Boot", usedIn: ["HyperCrypt", "Hospital Management System"] },
      { name: "Spring Data JPA", usedIn: ["Hospital Management System"] },
      { name: "ASP.NET Core MVC", usedIn: ["User Management Panel", "FUCHS internship"] },
      { name: "Entity Framework Core", usedIn: ["User Management Panel"] },
      { name: "FastAPI", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "React", usedIn: ["This website"] },
    ],
  },
  {
    title: "AI and computer vision",
    skills: [
      { name: "DINOv2", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "LightGlue", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "ALIKED", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "XoFTR / LoFTR", usedIn: ["TEKNOFEST AI in Aviation"] },
      { name: "Feature matching", usedIn: ["TEKNOFEST AI in Aviation"] },
    ],
  },
  {
    title: "Databases and tools",
    skills: [
      { name: "MySQL", usedIn: ["Hospital Management System", "MovieReview"] },
      { name: "SQL Server", usedIn: ["User Management Panel"] },
      { name: "Docker", usedIn: ["HyperCrypt"] },
      { name: "Git / GitHub" },
      { name: "Maven", usedIn: ["HyperCrypt"] },
      { name: "JUnit 5", usedIn: ["HyperCrypt"] },
      { name: "pytest" },
      { name: "Swagger", usedIn: ["User Management Panel"] },
      { name: "Power Automate", usedIn: ["FUCHS internship"] },
    ],
  },
  {
    title: "Concepts",
    wide: true,
    skills: [
      { name: "OOP" },
      { name: "RESTful services" },
      { name: "MVC" },
      { name: "DTO pattern" },
      { name: "Role-based authentication" },
      { name: "Unit testing" },
    ],
  },
];

const HINT = "Hover or tap a skill to see where I used it.";

function Skills() {
  const [active, setActive] = useState(null);

  const caption = active
    ? active.usedIn
      ? `${active.name} → ${active.usedIn.join(" · ")}`
      : `${active.name} → used across my projects`
    : HINT;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <p className="section-eyebrow">04 / stack</p>
        <h2 className="section-title">
          What I work with<span className="accent">.</span>
        </h2>

        <p className={`skills-caption ${active ? "is-active" : ""}`} aria-live="polite">
          <span className="skills-caption-prompt" aria-hidden="true">&gt;</span> {caption}
        </p>

        <div className="skills-grid" onMouseLeave={() => setActive(null)}>
          {groups.map((g) => (
            <div
              key={g.title}
              className={`skills-group ${g.wide ? "is-wide" : ""}`}
              data-aos="fade-up"
            >
              <h3>{g.title}</h3>
              <ul className="skills-list">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      className={`skill-chip ${active?.name === s.name ? "is-active" : ""} ${
                        s.usedIn ? "" : "is-plain"
                      }`}
                      onMouseEnter={() => setActive(s)}
                      onFocus={() => setActive(s)}
                      onClick={() => setActive(s)}
                      onBlur={() => setActive(null)}
                    >
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
