import React from "react";
import "./About.css";
import profile from "../assets/profile.webp";

const facts = [
  { label: "Based in", value: "İstanbul, Türkiye" },
  { label: "Studying", value: "Computer Engineering, İstanbul Aydın University · 2022–2027" },
  { label: "Focus", value: "Backend systems · Computer vision · Machine learning" },
  { label: "Languages", value: "Turkish (native) · English (B2) · Italian (A1)" },
];

function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner container">
        <div className="about-photo" data-aos="fade-up">
          <div className="about-photo-ring">
            <img
              src={profile}
              alt="Safiyye Kalemci"
              width="280"
              height="280"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-text" data-aos="fade-up" data-aos-delay="120">
          <p className="section-eyebrow">00 / about</p>
          <h2 className="section-title">
            Hi, I'm Safiyye<span className="accent">.</span>
          </h2>

          <p>
            I'm a final-year Computer Engineering student at İstanbul Aydın
            University. I build backend systems: REST APIs, MVC applications and
            relational databases with Java/Spring Boot, C#/ASP.NET Core and SQL,
            through three internships and a TÜBİTAK 2209-A research project that
            I co-authored and presented at an international conference.
          </p>
          <p>
            Lately my focus has shifted toward AI and computer vision. I
            captained our TEKNOFEST Artificial Intelligence in Aviation team,
            building a FastAPI service for UAV footage and the image matching
            pipeline with DINOv2, LightGlue and XoFTR. I'm also on a TEKNOFEST
            Rocket (B4) team developing RoketSIM, a C++ flight simulator, and my
            graduation project is an explainable model that forecasts biogas
            yield.
          </p>
          <p>
            I enjoy problems where solid engineering and{" "}
            <span className="hand-underline">learning systems</span> meet.
          </p>

          <dl className="about-facts">
            {facts.map((f) => (
              <div key={f.label} className="about-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
