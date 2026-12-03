import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Skills from "../components/Skills";
import Contact from "../components/Contact";

describe("Skills", () => {
  it("shows where a skill was used when hovered", async () => {
    const user = userEvent.setup();
    render(<Skills />);
    expect(screen.getByText(/Hover or tap a skill/)).toBeInTheDocument();

    await user.hover(screen.getByRole("button", { name: "Spring Boot" }));
    expect(screen.getByText(/Spring Boot → HyperCrypt · Hospital Management System/)).toBeInTheDocument();
  });

  it("works with the keyboard too", async () => {
    const user = userEvent.setup();
    render(<Skills />);
    await user.tab(); // first skill gets focus
    expect(screen.getByText(/Java → HyperCrypt/)).toBeInTheDocument();
  });
});

describe("Contact", () => {
  it("copies the e-mail address", async () => {
    const user = userEvent.setup(); // provides a test clipboard
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    render(<Contact />);

    await user.click(screen.getByRole("button", { name: /safiyyekalemci@gmail\.com/ }));
    expect(writeText).toHaveBeenCalledWith("safiyyekalemci@gmail.com");
    expect(await screen.findByText("Copied")).toBeInTheDocument();
  });
});
