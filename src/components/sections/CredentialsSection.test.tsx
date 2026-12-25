import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { LazyMotion, domAnimation } from "framer-motion";
import CredentialsSection from "./CredentialsSection";
import { credentials } from "../../constants/credentials";

const CARD_NAME = /^View details for /;

// jsdom has no IntersectionObserver; report every observed section as in view so
// framer-motion's `whileInView` animation can mount.
class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds: ReadonlyArray<number> = [];
  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    );
  }

  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

const renderSection = () =>
  render(
    <LazyMotion features={domAnimation}>
      <CredentialsSection />
    </LazyMotion>
  );

describe("CredentialsSection", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows only the top 6 advanced credentials by default", () => {
    renderSection();

    const cards = screen.getAllByRole("button", { name: CARD_NAME });
    expect(cards).toHaveLength(6);
    credentials.slice(0, 6).forEach((credential) => {
      expect(
        screen.getByRole("button", {
          name: `View details for ${credential.name}, issued by ${credential.issuer}`,
        })
      ).toBeTruthy();
    });
    expect(
      screen.queryByRole("button", {
        name: `View details for ${credentials[6].name}, issued by ${credentials[6].issuer}`,
      })
    ).toBeNull();
  });

  it("exposes an accessible toggle that expands all credentials and collapses back to 6", async () => {
    renderSection();

    const toggle = screen.getByRole("button", { name: `Show all ${credentials.length} credentials` });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe("credentials-grid");
    expect(document.getElementById("credentials-grid")).toBeTruthy();

    expect(screen.getByText(`${credentials.length} verified credentials`)).toBeTruthy();
    expect(screen.getByText("6 shown")).toBeTruthy();

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.textContent).toContain("Show 6 advanced only");
    expect(screen.getAllByRole("button", { name: CARD_NAME })).toHaveLength(credentials.length);
    expect(screen.getByText(`showing all ${credentials.length}`)).toBeTruthy();

    fireEvent.click(toggle);

    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.textContent).toContain(`Show all ${credentials.length} credentials`);

    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: CARD_NAME })).toHaveLength(6);
    });
    expect(screen.getByText("6 shown")).toBeTruthy();
  });
});
