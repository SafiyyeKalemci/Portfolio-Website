import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe("Day / night toggle", () => {
  it("starts at night", () => {
    render(<App />);
    expect(screen.getByRole("button", { name: /switch to day sky/i })).toBeInTheDocument();
  });

  it("switches theme, remembers it, and switches back", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /switch to day sky/i }));
    expect(document.documentElement.dataset.theme).toBe("day");
    expect(localStorage.getItem("theme")).toBe("day");

    await user.click(screen.getByRole("button", { name: /switch to night sky/i }));
    expect(document.documentElement.dataset.theme).toBe("night");
    expect(localStorage.getItem("theme")).toBe("night");
  });
});
