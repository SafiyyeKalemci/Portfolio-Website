import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import App from "../App";

describe("Page structure", () => {
  it("renders every section", () => {
    render(<App />);
    const titles = [
      /Safiyye Kalemci/,
      /Hi, I'm Safiyye/,
      /Things I've built/,
      /The journey so far/,
      /Where I studied/,
      /What I work with/,
      /Certificates and talks/,
      /build something that/,
    ];
    titles.forEach((title) => {
      expect(screen.getAllByRole("heading", { name: title }).length).toBeGreaterThan(0);
    });
  });

  it("every menu link points to a section that exists", () => {
    const { container } = render(<App />);
    const links = within(screen.getByRole("navigation")).getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      expect(container.querySelector(`[id="${id}"]`), `missing section #${id}`).not.toBeNull();
    });
  });

  it("every in-page link (#...) has a target", () => {
    const { container } = render(<App />);
    container.querySelectorAll('a[href^="#"]').forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      expect(container.querySelector(`[id="${id}"]`), `missing #${id}`).not.toBeNull();
    });
  });
});

describe("Links", () => {
  it("links that open a new tab can't control this page", () => {
    const { container } = render(<App />);
    const external = container.querySelectorAll('a[target="_blank"]');
    expect(external.length).toBeGreaterThan(5);
    external.forEach((link) => {
      const rel = link.getAttribute("rel") ?? "";
      expect(rel, link.getAttribute("href")).toContain("noopener");
      expect(rel, link.getAttribute("href")).toContain("noreferrer");
    });
  });

  it("web links use https", () => {
    const { container } = render(<App />);
    container.querySelectorAll('a[href^="http"]').forEach((link) => {
      expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    });
  });

  it("uses a single e-mail address everywhere", () => {
    const { container } = render(<App />);
    const mails = [...container.querySelectorAll('a[href^="mailto:"]')].map((a) =>
      a.getAttribute("href")
    );
    expect(mails.length).toBeGreaterThan(0);
    expect(new Set(mails)).toEqual(new Set(["mailto:safiyyekalemci@gmail.com"]));
  });
});
