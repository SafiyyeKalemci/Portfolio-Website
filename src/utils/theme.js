import { useCallback, useState } from "react";

// The first theme is set by a tiny script in index.html (before React
// loads) so the page never flashes in the wrong colours.
const THEME_COLOR = { night: "#0F1A2E", day: "#F7F3EA" };

function currentTheme() {
  if (typeof document === "undefined") return "night";
  return document.documentElement.dataset.theme === "day" ? "day" : "night";
}

export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "night" ? "day" : "night";
      document.documentElement.dataset.theme = next;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", THEME_COLOR[next]);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* private mode: the choice just won't be remembered */
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
