import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { LazyMotion, domAnimation } from "framer-motion";
import ProjectModal from "./ProjectModal";
import type { TProject } from "../../types";

const sampleProject: TProject = {
  name: "Test Treasure App",
  description: "A test project briefing.",
  tags: [{ name: "React", color: "blue-text-gradient" }],
  image: "/logo.webp",
  websiteLink: "https://example.com",
  githubLink: "https://github.com/BlackCat-cyber-creator",
  highlights: ["Fast WebGL scene"],
};

describe("ProjectModal", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders project details and closes on Escape key", () => {
    const onClose = vi.fn();
    render(
      <LazyMotion features={domAnimation}>
        <ProjectModal project={sampleProject} onClose={onClose} />
      </LazyMotion>
    );

    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByText("Test Treasure App")).toBeTruthy();
    expect(screen.getByText("Fast WebGL scene")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes when clicking the close button", () => {
    const onClose = vi.fn();
    render(
      <LazyMotion features={domAnimation}>
        <ProjectModal project={sampleProject} onClose={onClose} />
      </LazyMotion>
    );

    fireEvent.click(screen.getByLabelText("Close modal"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
