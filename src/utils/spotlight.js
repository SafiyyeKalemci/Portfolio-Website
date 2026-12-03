// Soft lantern light that follows the cursor inside a card.
// Usage: <div className="spotlight" onMouseMove={trackSpotlight}>
export function trackSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
