import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Hero.css";
import NightSky from "./NightSky";
import Glider3D from "./Glider3D";
import { canUse3D } from "../utils/webgl";

const COMMAND = "whoami";

// Types the terminal command one letter at a time
function useTyping(text, speed = 60, startDelay = 150) {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(reduceMotion ? text : "");

  useEffect(() => {
    if (reduceMotion) return;
    let i = 0;
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setTyped(text.slice(0, i));
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, speed, startDelay, reduceMotion]);

  return typed;
}

// Sets --hero-p (0 → 1) on the hero while it scrolls out of view
function useHeroProgress(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(Math.max(window.scrollY / el.offsetHeight, 0), 1);
      el.style.setProperty("--hero-p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}

function Hero({ theme = "night" }) {
  const heroRef = useRef(null);
  useHeroProgress(heroRef);
  const typed = useTyping(COMMAND);
  const [use3D] = useState(canUse3D);
  // The SVG glider is only a fallback: shown when 3D can't run or fails to load
  const [glider3DFailed, setGlider3DFailed] = useState(false);
  const handleReady = useCallback(() => {}, []);
  const handleError = useCallback(() => setGlider3DFailed(true), []);
  const [canHover] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches
  );

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <NightSky
        hideGlider={use3D && !glider3DFailed}
        interactive={canHover && theme === "night"}
      />
      {use3D && !glider3DFailed && (
        <Glider3D onReady={handleReady} onError={handleError} theme={theme} />
      )}

      <div className="hero-content container">
        <p className="hero-prompt" aria-label={`~/safiyye $ ${COMMAND}`}>
          <span aria-hidden="true">
            ~/safiyye <span className="hero-prompt-sign">$</span> {typed}
            <span className="hero-cursor">▍</span>
          </span>
        </p>

        {/* Fades in with pure CSS as soon as it is drawn — no timers */}
        <div className="hero-reveal">
          <h1 className="hero-name">Safiyye Kalemci</h1>
          <p className="hero-role">Backend &amp; AI Engineer</p>
          <p className="hero-intro">
            I build reliable backend systems and teach machines to see.
            Final-year Computer Engineering student at İstanbul Aydın
            University.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View my work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </div>
      </div>

      {canHover && theme === "night" && (
        <p className="hero-hint" aria-hidden="true">
          move your cursor across the sky — stars connect like matched keypoints
        </p>
      )}

      <a href="#about" className="hero-scroll" aria-label="Scroll to About">
        <span>scroll</span>
        <span className="hero-scroll-line" aria-hidden="true"></span>
      </a>
    </section>
  );
}

export default Hero;
