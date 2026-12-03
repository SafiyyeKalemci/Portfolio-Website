import React, { useEffect, useRef, useState } from "react";

// WebGL available and the user hasn't asked for reduced motion?
export function canUse3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// Loads three.js only when needed, so the first paint stays fast
function Glider3D({ onReady, theme = "night" }) {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("../three/gliderScene.js")
      .then(({ createGliderScene }) => {
        if (cancelled || !canvasRef.current) return;
        apiRef.current = createGliderScene(canvasRef.current, {
          theme: themeRef.current,
          onFirstFrame: () => {
            setReady(true);
            onReady?.();
          },
        });
      })
      .catch(() => {
        /* keep the SVG fallback */
      });
    return () => {
      cancelled = true;
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, [onReady]);

  // Recolour lights and clouds when the theme changes
  useEffect(() => {
    apiRef.current?.setTheme(theme);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`glider-canvas ${ready ? "is-ready" : ""}`}
      aria-hidden="true"
    />
  );
}

export default Glider3D;
