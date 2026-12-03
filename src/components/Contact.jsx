import React, { useMemo, useState } from "react";
import "./Contact.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiCopy, FiCheck } from "react-icons/fi";

const EMAIL = "safiyyekalemci@gmail.com";

function PaperPlane() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22 11 13 2 9z" />
    </svg>
  );
}

// Deterministic grass blades for the footer
function makeBlades(count) {
  let s = 7;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  return Array.from({ length: count }, (_, i) => {
    const x = (i / count) * 1440 + rand() * 10;
    const h = 40 + rand() * 70;
    const w = 6 + rand() * 6;
    const lean = (rand() - 0.5) * 24;
    return {
      id: i,
      d: `M${x - w / 2} 140 Q${x + lean / 2} ${140 - h / 2} ${x + lean} ${140 - h} Q${x + lean / 3} ${140 - h / 2} ${x + w / 2} 140 Z`,
      delay: (rand() * -6).toFixed(2),
      duration: (4 + rand() * 3).toFixed(2),
      tone: rand() < 0.35 ? "var(--grass-2)" : "var(--grass-1)",
    };
  });
}

function Contact() {
  const [flying, setFlying] = useState(false);
  const [copied, setCopied] = useState(false);
  const blades = useMemo(() => makeBlades(150), []);

  const sendPlane = () => {
    setFlying(true);
    setTimeout(() => setFlying(false), 1400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner container" data-aos="fade-up">
        <p className="contact-command">
          <span>&gt;</span> contact --email
        </p>
        <h2 className="contact-title">
          Let's build something that <em>flies</em>.
        </h2>
        <p className="contact-text">
          Open to internships, graduate roles and research collaborations in
          backend development and AI.
        </p>

        <div className="contact-actions">
          <a
            href={`mailto:${EMAIL}`}
            className={`btn btn-primary plane-btn ${flying ? "is-flying" : ""}`}
            onClick={sendPlane}
          >
            <span className="plane-icon">
              <PaperPlane />
            </span>
            Send a paper plane
          </a>

          <button type="button" className="btn btn-ghost" onClick={copyEmail}>
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Copied" : EMAIL}</span>
          </button>
        </div>

        <div className="contact-social">
          <a href="https://www.linkedin.com/in/safiyye-kalemci-61b587273/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href="https://github.com/SafiyyeKalemci" target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>

      <footer className="footer">
        <svg className="grass" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
          {blades.map((b) => (
            <path
              key={b.id}
              d={b.d}
              className="blade"
              style={{
                fill: b.tone,
                animationDelay: `${b.delay}s`,
                animationDuration: `${b.duration}s`,
              }}
            />
          ))}
          <rect x="0" y="128" width="1440" height="12" style={{ fill: "var(--grass-1)" }} />
          <g fill="#F6C177">
            <circle className="firefly" cx="300" cy="50" r="2.5" />
            <circle className="firefly f2" cx="1100" cy="34" r="2" />
            <circle className="firefly f3" cx="760" cy="66" r="2" />
          </g>
        </svg>
        <p className="copyright">© 2026 Safiyye Kalemci · Built with React and three.js</p>
      </footer>
    </section>
  );
}

export default Contact;
