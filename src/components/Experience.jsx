import React, { useRef } from "react";
import { motion as Motion, useScroll, useSpring, useTransform } from "framer-motion";
import "./Experience.css";

// Internships, oldest first, ending at the "next stop"
const waypoints = [
  {
    date: "Oct 2025 – Jan 2026",
    title: "IAU Corporate Communications Directorate",
    role: "Web Development Intern",
    points: [
      "Developed backend modules with PHP and interface components with HTML/CSS/JavaScript alongside the development team.",
    ],
  },
  {
    date: "Feb – Apr 2026",
    title: "IAU Technology Development Center",
    role: "Web Development Intern",
    points: [
      "Built and launched the center's production website with WordPress, focusing on content structure, responsive design and performance.",
    ],
  },
  {
    date: "Jul – Aug 2026",
    title: "FUCHS Lubricants Türkiye",
    role: "IT Intern",
    points: [
      "Built a full-stack User Management Panel with C# and ASP.NET Core MVC: CRUD, role-based authentication (Identity), DTOs, soft delete and dashboard analytics.",
      "Automated workflows with Microsoft Power Automate.",
      "Analyzed enterprise workflows (Agora/SAP) and drafted functional IT requirement reports.",
    ],
  },
];

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2c.8 0 1.2 1 1.2 2v5L21 13v2l-7.8-2.2V18l2.3 1.8v1.7L12 20.5l-3.5 1v-1.7l2.3-1.8v-5.2L3 15v-2l7.8-4V4c0-1 .4-2 1.2-2z"
      />
    </svg>
  );
}

function Experience() {
  const routeRef = useRef(null);

  // Progress of the route while it scrolls through the viewport
  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const planeTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section id="experience" className="experience">
      <div className="container">
        <p className="section-eyebrow">02 / flight path</p>
        <h2 className="section-title">
          The journey so far<span className="accent">.</span>
        </h2>

        <div className="route" ref={routeRef}>
          {/* Dashed track, the solid line that fills as you scroll, and the plane */}
          <div className="route-track" aria-hidden="true">
            <Motion.div className="route-fill" style={{ scaleY: progress }} />
            <Motion.div className="route-plane" style={{ top: planeTop }}>
              <PlaneIcon />
            </Motion.div>
          </div>

          <ol className="route-list">
            {waypoints.map((w) => (
              <li key={w.title} className="waypoint" data-aos="fade-up">
                <span className="waypoint-dot" aria-hidden="true"></span>
                <div className="waypoint-meta">
                  <span className="waypoint-date">{w.date}</span>
                </div>
                <h3 className="waypoint-title">{w.title}</h3>
                <p className="waypoint-role">{w.role}</p>
                {w.points.length > 0 && (
                  <ul className="waypoint-points">
                    {w.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}

            {/* Destination */}
            <li className="waypoint waypoint-next" data-aos="fade-up">
              <span className="waypoint-dot" aria-hidden="true"></span>
              <div className="waypoint-meta">
                <span className="waypoint-date">2027</span>
                <span className="waypoint-type type-next">Next stop</span>
              </div>
              <h3 className="waypoint-title">Graduation</h3>
              <p className="waypoint-role">
                Open to opportunities in backend development and AI.{" "}
                <a href="#contact">Let's talk →</a>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
