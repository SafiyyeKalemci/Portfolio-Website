import React from "react";
import "./Education.css";
import { trackSpotlight } from "../utils/spotlight";

const schools = [
  {
    date: "2022 – 2027",
    label: "B.Sc.",
    name: "İstanbul Aydın University",
    program: "Computer Engineering",
    place: "İstanbul, Türkiye",
    highlight: "GPA 3.53 / 4.00",
  },
  {
    date: "Feb – Jul 2025",
    label: "Erasmus+",
    name: "University of Trento",
    program: "Exchange semester",
    place: "Trento, Italy",
  },
];

function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <p className="section-eyebrow">03 / education</p>
        <h2 className="section-title">
          Where I studied<span className="accent">.</span>
        </h2>

        <div className="edu-grid">
          {schools.map((s, i) => (
            <article
              key={s.name}
              className="edu-card spotlight"
              onMouseMove={trackSpotlight}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className="edu-top">
                <span className="edu-date">{s.date}</span>
                <span className="edu-label">{s.label}</span>
              </div>
              <h3>{s.name}</h3>
              <p className="edu-program">{s.program}</p>
              <div className="edu-bottom">
                <span className="edu-place">{s.place}</span>
                {s.highlight && <span className="edu-highlight">{s.highlight}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
