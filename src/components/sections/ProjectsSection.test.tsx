import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { LazyMotion, domAnimation } from "framer-motion";
import ProjectsSection from "./ProjectsSection";
import { projects } from "../../constants";

const CARD_NAME = /^View details for /;
const INITIAL_VISIBLE_COUNT = 6;

const renderSection = () =>
  render(
    <LazyMotion features={domAnimation}>
      <ProjectsSection />
    </LazyMotion>
  );

describe("ProjectsSection", () => {
  afterEach(() => {
    cleanup();
  });

  it("shows only the top 6 projects (flagships included) by default", () => {
    renderSection();

    const cards = screen.getAllByRole("button", { name: CARD_NAME });
    expect(cards).toHaveLength(INITIAL_VISIBLE_COUNT);
    projects.slice(0, INITIAL_VISIBLE_COUNT).forEach((project) => {
      expect(screen.getByRole("button", { name: `View details for ${project.name}` })).toBeTruthy();
    });
    expect(
      screen.queryByRole("button", { name: `View details for ${projects[INITIAL_VISIBLE_COUNT].name}` })
    ).toBeNull();

    expect(screen.getByText(`${projects.length} projects`)).toBeTruthy();
    expect(screen.getByText(`top ${INITIAL_VISIBLE_COUNT} shown`)).toBeTruthy();
  });

  it("exposes an accessible toggle that expands all projects and collapses back to 6", async () => {
    renderSection();

    const toggle = screen.getByRole("button", { name: "Show all" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe("projects-grid");
    expect(document.getElementById("projects-grid")).toBeTruthy();

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.textContent).toContain(`Show top ${INITIAL_VISIBLE_COUNT} only`);
    expect(screen.getAllByRole("button", { name: CARD_NAME })).toHaveLength(projects.length);
    expect(screen.getByText(`showing all ${projects.length}`)).toBeTruthy();
    projects.slice(INITIAL_VISIBLE_COUNT).forEach((project) => {
      expect(screen.getByRole("button", { name: `View details for ${project.name}` })).toBeTruthy();
    });

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.textContent).toContain("Show all");

    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: CARD_NAME })).toHaveLength(
        INITIAL_VISIBLE_COUNT
      );
    });
    expect(screen.getByText(`top ${INITIAL_VISIBLE_COUNT} shown`)).toBeTruthy();
  });
});
