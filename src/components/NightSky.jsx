import React, { useEffect, useMemo, useRef, useState } from "react";

// Small deterministic random generator so the stars stay
// in the same place on every visit (no layout "jumping").
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeStars(count) {
  const rand = seeded(42);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: rand() * 1440,
    y: rand() * 520,
    r: rand() < 0.15 ? 1.6 : 0.6 + rand() * 0.7,
    delay: (rand() * 6).toFixed(2),
    duration: (3 + rand() * 4).toFixed(2),
  }));
}

// A few brighter stars joined into a small constellation
const constellation = [
  [820, 120],
  [905, 80],
  [990, 138],
  [1060, 102],
  [930, 200],
];
const constellationLines = [
  [0, 1],
  [1, 2],
  [2, 3],
  [1, 4],
];

// Small flocks for the day sky. They fly in the band above the text.
// restX: where each flock rests when the user prefers reduced motion.
const flocks = [
  { y: 95, duration: 46, delay: -8, restX: 980, scale: 1.3, birds: [[0, 0], [46, 22], [92, -10]] },
  { y: 160, duration: 62, delay: -30, restX: 620, scale: 1, birds: [[0, 0], [42, 20], [86, 4], [128, 28]] },
  { y: 70, duration: 75, delay: -52, restX: 1300, scale: 0.85, birds: [[0, 0], [40, 16]] },
];

const MATCH_RADIUS = 170; // in sky units (viewBox is 1440 × 800)
const MAX_MATCHED = 7;

/*
 * Stars near the cursor connect to each other, like keypoints
 * being matched between two images (a nod to the TEKNOFEST work).
 */
function useStarMatching(svgRef, stars, enabled) {
  const [pointer, setPointer] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        if (e.clientY > rect.bottom || e.clientY < rect.top) {
          setPointer(null);
          return;
        }
        const pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        setPointer({ x: p.x, y: p.y });
      });
    };
    const onLeave = () => setPointer(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [svgRef, enabled]);

  return useMemo(() => {
    if (!pointer) return { near: [], links: [] };
    const near = stars
      .map((s) => ({ ...s, d: Math.hypot(s.x - pointer.x, s.y - pointer.y) }))
      .filter((s) => s.d < MATCH_RADIUS)
      .sort((a, b) => a.d - b.d)
      .slice(0, MAX_MATCHED);

    // Link each star to its nearest neighbour in the group
    const links = [];
    const seen = new Set();
    near.forEach((a) => {
      let best = null;
      let bestD = Infinity;
      near.forEach((b) => {
        if (a.id === b.id) return;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bestD) {
          bestD = d;
          best = b;
        }
      });
      if (!best) return;
      const key = [a.id, best.id].sort().join("-");
      if (seen.has(key)) return;
      seen.add(key);
      links.push({ key, a, b: best, strength: 1 - Math.max(a.d, best.d) / MATCH_RADIUS });
    });
    return { near, links };
  }, [pointer, stars]);
}

function NightSky({ hideGlider = false, interactive = true }) {
  const svgRef = useRef(null);
  const stars = useMemo(() => makeStars(120), []);
  const { near, links } = useStarMatching(svgRef, stars, interactive);

  return (
    <div className="night-sky" aria-hidden="true">
      <svg
        ref={svgRef}
        className="night-sky-svg"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="sky-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sky-top)" }} />
            <stop offset="0.6" style={{ stopColor: "var(--sky-mid)" }} />
            <stop offset="1" style={{ stopColor: "var(--sky-bottom)" }} />
          </linearGradient>
          <radialGradient id="moon-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" style={{ stopColor: "var(--orb-glow)", stopOpacity: 0.32 }} />
            <stop offset="1" style={{ stopColor: "var(--orb-glow)", stopOpacity: 0 }} />
          </radialGradient>
        </defs>

        <rect width="1440" height="800" fill="url(#sky-gradient)" />

        {/* Moon by night, sun by day */}
        <circle cx="1200" cy="150" r="130" fill="url(#moon-glow)" />
        <circle className="orb" cx="1200" cy="150" r="34" />

        {/* Twinkling stars */}
        <g className="night-only" fill="#F4EDE4">
          {stars.map((s) => (
            <circle
              key={s.id}
              className="star"
              cx={s.x}
              cy={s.y}
              r={s.r}
              style={{
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}
        </g>

        {/* Constellation */}
        <g className="constellation night-only">
          {constellationLines.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={constellation[a][0]}
              y1={constellation[a][1]}
              x2={constellation[b][0]}
              y2={constellation[b][1]}
            />
          ))}
          {constellation.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.8" />
          ))}
        </g>

        {/* Matched stars near the cursor */}
        <g className="matches night-only">
          {links.map((l) => (
            <line
              key={l.key}
              x1={l.a.x}
              y1={l.a.y}
              x2={l.b.x}
              y2={l.b.y}
              style={{ opacity: 0.25 + l.strength * 0.65 }}
            />
          ))}
          {near.map((s) => (
            <circle key={s.id} cx={s.x} cy={s.y} r={s.r + 1.6} />
          ))}
        </g>

        {/* Low mist along the bottom */}
        <g style={{ fill: "var(--mist)" }} opacity="0.07">
          <ellipse cx="700" cy="800" rx="560" ry="70" />
          <ellipse cx="1300" cy="790" rx="320" ry="60" />
        </g>

        {/* Fireflies */}
        <g className="night-only" fill="#F6C177">
          <circle className="firefly" cx="1250" cy="470" r="2.2" />
          <circle className="firefly f2" cx="1320" cy="610" r="1.8" />
          <circle className="firefly f3" cx="960" cy="650" r="2" />
        </g>

        {/* Birds (day only): each flock crosses the sky, wings flapping */}
        <g className="day-only birds">
          {flocks.map((f, i) => (
            <g
              key={i}
              className="flock"
              style={{
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                "--rest-x": `${f.restX}px`,
              }}
            >
              <g transform={`translate(0 ${f.y}) scale(${f.scale})`}>
                {f.birds.map(([dx, dy], j) => (
                  <g key={j} transform={`translate(${dx} ${dy})`}>
                    <path
                      className="bird-wing"
                      d="M0 0 Q5 -6 10 0 Q15 -6 20 0"
                      style={{ animationDelay: `${-(i * 0.3 + j * 0.17)}s` }}
                    />
                  </g>
                ))}
              </g>
            </g>
          ))}
        </g>

        {/* SVG glider and cloud: shown until the 3D scene is ready,
            and kept as the fallback when 3D is unavailable */}
        <g className={`svg-flyer ${hideGlider ? "is-hidden" : ""}`}>
          <g className="cloud cloud-near">
            <g fill="#F4EDE4" opacity="0.85">
              <ellipse cx="1080" cy="560" rx="135" ry="34" />
              <ellipse cx="1030" cy="537" rx="70" ry="40" />
              <ellipse cx="1105" cy="527" rx="66" ry="46" />
              <ellipse cx="1165" cy="552" rx="64" ry="30" />
            </g>
            <ellipse cx="1090" cy="580" rx="150" ry="20" fill="#D9CBE8" opacity="0.45" />
          </g>
          <g className="glider">
            <g transform="translate(940 360) rotate(-8) scale(0.85)">
              <path d="M-40 4 C-90 10 -150 0 -220 14" stroke="#F4EDE4" strokeWidth="1.5" fill="none" opacity="0.3" strokeDasharray="4 8" />
              <path d="M0 0 L150 -6 L160 0 L150 6 Z" fill="#F6C177" />
              <path d="M60 -2 L95 -70 L112 -70 L88 -2 Z" fill="#F4EDE4" />
              <path d="M60 2 L95 58 L112 58 L88 2 Z" fill="#E3D4C0" />
              <path d="M8 -1 L-6 -28 L4 -28 L20 -1 Z" fill="#F4EDE4" />
              <circle cx="128" cy="0" r="5" fill="#0F1A2E" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

export default NightSky;
