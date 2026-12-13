import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home, { metadata as homeMetadata } from "@/app/page";
import { buildLandingJsonLd } from "@/lib/seo";
import { __resetThemeForTests } from "@/lib/theme";
import { LANDING_COPY } from "@/locale/landing";

describe("Public Landing Page (/)", () => {
  afterEach(() => {
    __resetThemeForTests();
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.classList.remove("dark");
    window.localStorage.clear();
  });
  it("declares the homepage canonical URL on page metadata", () => {
    expect(homeMetadata.alternates?.canonical).toBe("/");
  });

  it("renders the standardized moon brand mark, semantic hero, interactive stageshow, >=44px CTAs, and feature highlights", () => {
    render(<Home />);

    expect(screen.getAllByTestId("ipon-brand-mark").length).toBeGreaterThanOrEqual(
      1,
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(LANDING_COPY.hero.title);

    expect(
      screen.getByRole("tablist", {
        name: LANDING_COPY.stageshow.tablistLabel,
      }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("payday-horizon-ring")).toBeInTheDocument();

    const signUpLinks = screen.getAllByRole("link", {
      name: LANDING_COPY.hero.primaryCta,
    });
    expect(signUpLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of signUpLinks) {
      expect(link).toHaveAttribute("href", "/sign-up");
      expect(link.className).toContain("min-h-[44px]");
    }

    const signInLinks = screen.getAllByRole("link", {
      name: LANDING_COPY.hero.secondaryCta,
    });
    expect(signInLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of signInLinks) {
      expect(link).toHaveAttribute("href", "/login");
      expect(link.className).toContain("min-h-[44px]");
    }

    for (const feature of LANDING_COPY.features.items) {
      expect(
        screen.getByRole("heading", { level: 3, name: feature.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(feature.description)).toBeInTheDocument();
    }
  });

  it("renders the direct-answer FAQ section and matching @graph JSON-LD", () => {
    const { container } = render(<Home />);

    expect(
      screen.getByRole("heading", { level: 2, name: LANDING_COPY.faq.heading }),
    ).toBeInTheDocument();

    for (const item of LANDING_COPY.faq.items) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
      expect(screen.getByText(item.answer)).toBeInTheDocument();
    }

    const jsonLdScript = container.querySelector(
      'script[type="application/ld+json"]',
    );
    expect(jsonLdScript).not.toBeNull();
    const parsed = JSON.parse(jsonLdScript?.textContent ?? "{}");
    expect(parsed).toEqual(buildLandingJsonLd(LANDING_COPY.faq.items));
  });

  // landing-theme-toggle: allow visitors to cycle all four Ipon themes directly from the landing header
  it("renders a >=44px theme toggle button that cycles across all four themes", () => {
    render(<Home />);

    const toggle = screen.getByTestId("landing-theme-toggle");
    expect(toggle.className).toContain("min-h-[44px]");
    expect(toggle).toHaveAttribute(
      "aria-label",
      `${LANDING_COPY.nav.themeTogglePrefix}: ${LANDING_COPY.nav.themeLabels.emeraldLight}`,
    );

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("emerald");

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("charlotte");

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("charlotte");

    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("emerald");
  });
});
