import "@testing-library/jest-dom";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LandingStageshow } from "@/components/landing/landing-stageshow";
import { LANDING_COPY } from "@/locale/landing";

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("LandingStageshow", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders Horizon act initially with PaydayHorizonRing, live expense chip math, and >=44px touch targets", () => {
    mockMatchMedia(false);
    render(<LandingStageshow />);

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(LANDING_COPY.stageshow.acts.length);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    for (const tab of tabs) {
      expect(tab.className).toContain("min-h-[44px]");
    }

    expect(screen.getByTestId("payday-horizon-ring")).toBeInTheDocument();
    expect(screen.getByText("₱485")).toBeInTheDocument();
    expect(screen.getByText("₱5,335")).toBeInTheDocument();

    const lunchChip = screen.getByRole("button", {
      name: LANDING_COPY.stageshow.horizon.sampleExpenses[0].label,
    });
    expect(lunchChip.className).toContain("min-h-[44px]");
    expect(lunchChip).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(lunchChip);
    expect(lunchChip).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("₱472")).toBeInTheDocument();
    expect(screen.getByText("₱5,190")).toBeInTheDocument();

    fireEvent.click(lunchChip);
    expect(screen.getByText("₱485")).toBeInTheDocument();
    expect(screen.getByText("₱5,335")).toBeInTheDocument();
  });

  it("supports keyboard navigation across all five acts and zero-drift wallet transfer preview", () => {
    mockMatchMedia(false);
    render(<LandingStageshow />);

    const tabs = screen.getAllByRole("tab");

    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(LANDING_COPY.stageshow.wallets.heading),
    ).toBeInTheDocument();
    expect(screen.getByText("₱21,550")).toBeInTheDocument();
    expect(screen.getByText("₱3,420")).toBeInTheDocument();

    const transferBtn = screen.getByRole("button", {
      name: LANDING_COPY.stageshow.wallets.transferButtonDefault,
    });
    expect(transferBtn.className).toContain("min-h-[44px]");
    fireEvent.click(transferBtn);

    expect(screen.getByText("₱3,920")).toBeInTheDocument();
    expect(screen.getByText("₱14,300")).toBeInTheDocument();
    expect(screen.getByText("₱21,550")).toBeInTheDocument();

    fireEvent.keyDown(tabs[1], { key: "End" });
    expect(tabs[4]).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(LANDING_COPY.stageshow.budget.heading),
    ).toBeInTheDocument();
    expect(screen.getByTestId("budget-mini-circle")).toBeInTheDocument();

    fireEvent.keyDown(tabs[4], { key: "ArrowLeft" });
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(LANDING_COPY.stageshow.goals.goalHeading),
    ).toBeInTheDocument();

    fireEvent.keyDown(tabs[3], { key: "ArrowLeft" });
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(LANDING_COPY.stageshow.localImport.heading),
    ).toBeInTheDocument();

    fireEvent.keyDown(tabs[2], { key: "Home" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("exposes a Pause/Play toggle and defaults to paused when prefers-reduced-motion is enabled", () => {
    mockMatchMedia(true);
    render(<LandingStageshow />);

    const toggle = screen.getByRole("button", {
      name: LANDING_COPY.stageshow.playLabel,
    });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle.className).toContain("min-h-[44px]");

    fireEvent.click(toggle);
    expect(
      screen.getByRole("button", {
        name: LANDING_COPY.stageshow.pauseLabel,
      }),
    ).toHaveAttribute("aria-pressed", "false");
  });

  // landing-page-visual-overhaul: auto-pause playback immediately on user scroll so auto-play never fights scroll-sync
  it("auto-pauses playback immediately when the user scrolls", () => {
    mockMatchMedia(false);
    Object.defineProperty(window, "scrollY", { value: 0, writable: true });
    render(<LandingStageshow />);

    expect(
      screen.getByRole("button", { name: LANDING_COPY.stageshow.pauseLabel }),
    ).toHaveAttribute("aria-pressed", "false");

    Object.defineProperty(window, "scrollY", { value: 48, writable: true });
    fireEvent.scroll(window);

    expect(
      screen.getByRole("button", { name: LANDING_COPY.stageshow.playLabel }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  // landing-page-visual-overhaul: F1 advance acts outside setBeatState updater without cross-component render warnings
  it("advances to the next act via onActiveIndexChange after three beats without updater side effects", () => {
    vi.useFakeTimers();
    mockMatchMedia(false);
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const onActiveIndexChange = vi.fn();

    render(
      <LandingStageshow
        activeIndex={0}
        onActiveIndexChange={onActiveIndexChange}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(1800);
    });
    expect(onActiveIndexChange).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1800);
    });
    expect(onActiveIndexChange).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1800);
    });
    expect(onActiveIndexChange).toHaveBeenCalledTimes(1);
    expect(onActiveIndexChange).toHaveBeenCalledWith(1);
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  // landing-page-visual-overhaul: F2 keep button DOM node mounted and focused when clicking during active demo beat
  it("preserves button focus and DOM identity when clicked during its highlighted demo beat", () => {
    vi.useFakeTimers();
    mockMatchMedia(false);
    render(<LandingStageshow />);

    act(() => {
      vi.advanceTimersByTime(1800);
    });

    const lunchChip = screen.getByRole("button", {
      name: LANDING_COPY.stageshow.horizon.sampleExpenses[0].label,
    });
    lunchChip.focus();
    expect(document.activeElement).toBe(lunchChip);

    fireEvent.click(lunchChip);
    expect(document.activeElement).toBe(lunchChip);
  });
});
