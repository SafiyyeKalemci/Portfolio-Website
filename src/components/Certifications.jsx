import React from "react";
import "./Certifications.css";
import { FiArrowUpRight } from "react-icons/fi";
import IWW2025 from "../assets/IWW2025.pdf";
import JAVA_BTK from "../assets/JAVA_BTK.pdf";
import IBM from "../assets/IBM.pdf";
import QNB from "../assets/QNB_101.pdf";
import FAB from "../assets/FabSparkFellowship.pdf";
import FUCHS from "../assets/Fuchs_Lubricants_Türkiye.pdf";
import KAMP from "../assets/Kamp_Plus_IT_Camp.pdf";

const groups = [
  {
    title: "Conferences",
    items: [
      {
        name: "12th International IWW Conference",
        issuer: "İstanbul Technical University · Oral presentation, abstract published",
        date: "Nov 2025",
        file: IWW2025,
      },
    ],
  },
  {
    title: "Programs and certificates",
    items: [
      {
        name: "Kamp+ IT Camp",
        issuer: "Turkcell Academy · Ministry of Youth and Sports",
        date: "2026",
        file: KAMP,
      },
      { name: "FAB Spark Fellowship", issuer: "Fab Technologies Inc.", date: "Feb 2026", file: FAB },
      { name: "Move-In-Tern Internship Program", issuer: "FUCHS Lubricants Türkiye", date: "2026", file: FUCHS },
      { name: "IBM ile Kodluyoruz: CyberStart", issuer: "Kodluyoruz × IBM", file: IBM },
      { name: "QNB 101 Online Internship Program", issuer: "QNB", file: QNB },
      { name: "Introduction to Programming with Java", issuer: "BTK Academy", file: JAVA_BTK },
    ],
  },
];

function Certifications() {
  return (
    <section id="certifications" className="certification">
      <div className="container">
        <p className="section-eyebrow">05 / recognition</p>
        <h2 className="section-title">
          Certificates and talks<span className="accent">.</span>
        </h2>

        <div className="cert-groups">
          {groups.map((g) => (
            <div key={g.title} className="cert-group" data-aos="fade-up">
              <h3>{g.title}</h3>
              <ul className="cert-list">
                {g.items.map((c) => {
                  const body = (
                    <>
                      <span className="cert-name">{c.name}</span>
                      <span className="cert-issuer">{c.issuer}</span>
                      <span className="cert-date">{c.date}</span>
                      {c.file ? (
                        <span className="cert-view">
                          View <FiArrowUpRight aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="cert-view is-empty" aria-hidden="true"></span>
                      )}
                    </>
                  );
                  return (
                    <li key={c.name}>
                      {c.file ? (
                        <a
                          className="cert-row"
                          href={c.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${c.name} certificate (PDF)`}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="cert-row">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
