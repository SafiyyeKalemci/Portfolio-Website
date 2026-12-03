import React, { useEffect, useRef, useState } from "react";

// Loads three.js only when needed, so the first paint stays fast
function Glider3D({ onReady, onError, theme = "night" }) {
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
        // three.js failed to load or WebGL broke: show the SVG glider instead
        if (!cancelled) onError?.();
      });
    return () => {
      cancelled = true;
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, [onReady, onError]);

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
