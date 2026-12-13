"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import {
  BudgetScene,
  GoalsScene,
  HorizonScene,
  LocalImportScene,
  WalletsScene,
} from "@/components/landing/stageshow-scenes";
import { LANDING_COPY } from "@/locale/landing";
import { cn } from "@/lib/utils";

const BEAT_MS = 1800;
const BEATS_PER_ACT = 3;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const CLICK_BEATS = new Set(["0-1", "0-2", "1-1", "2-2", "3-1", "4-1"]);

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface LandingStageshowProps {
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  disableAutoCycle?: boolean;
}

export function LandingStageshow({
  activeIndex: controlledIndex,
  onActiveIndexChange,
  disableAutoCycle = false,
}: LandingStageshowProps = {}) {
  const acts = LANDING_COPY.stageshow.acts;
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [uncontrolledIndex, setUncontrolledIndex] = useState(0);
  const activeIndex = controlledIndex ?? uncontrolledIndex;
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [beatState, setBeatState] = useState({ act: 0, beat: 0 });
  const [selectedExpenseIds, setSelectedExpenseIds] = useState<string[]>([]);
  const [transferApplied, setTransferApplied] = useState(false);
  const [foodLimitBoosted, setFoodLimitBoosted] = useState(false);
  const [cursorCoords, setCursorCoords] = useState<{
    x: number;
    y: number;
    visible: boolean;
  }>({ x: 0, y: 0, visible: false });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const isPaused = userPaused ?? (disableAutoCycle || prefersReducedMotion);
  const isPlaying = !isPaused;
  const demoBeat = beatState.act === activeIndex ? beatState.beat : 0;

  useEffect(() => {
    if (!isPlaying) return;
    const panel = panelRef.current;
    if (!panel) return;
    const key = `${activeIndex}-${demoBeat}`;
    const target =
      panel.querySelector<HTMLElement>(`[data-demo-target="${key}"]`) ??
      panel.querySelector<HTMLElement>(`[data-demo-target="${activeIndex}-1"]`);
    if (!target) return;

    const frame = window.requestAnimationFrame(() => {
      const panelRect = panel.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (panelRect.width === 0 || targetRect.width === 0) return;
      setCursorCoords({
        x: Math.round(targetRect.left - panelRect.left + targetRect.width * 0.5),
        y: Math.round(targetRect.top - panelRect.top + targetRect.height * 0.55),
        visible: true,
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activeIndex, demoBeat, isPlaying]);

  useEffect(() => {
    if (!isPlaying || typeof window === "undefined") return;
    const startY = window.scrollY;
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > 12) {
        setUserPaused(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (demoBeat + 1 < BEATS_PER_ACT) {
        setBeatState({ act: activeIndex, beat: demoBeat + 1 });
        return;
      }
      const nextAct = (activeIndex + 1) % acts.length;
      setBeatState({ act: nextAct, beat: 0 });
      if (onActiveIndexChange) {
        onActiveIndexChange(nextAct);
      } else {
        setUncontrolledIndex(nextAct);
      }
    }, BEAT_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, acts.length, activeIndex, demoBeat, onActiveIndexChange]);

  const handleSelectStage = (index: number, focusTab = false) => {
    if (onActiveIndexChange) {
      onActiveIndexChange(index);
    } else {
      setUncontrolledIndex(index);
    }
    setBeatState({ act: index, beat: 0 });
    if (focusTab) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleSelectStage((index + 1) % acts.length, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleSelectStage((index - 1 + acts.length) % acts.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      handleSelectStage(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      handleSelectStage(acts.length - 1, true);
    }
  };

  const handleToggleExpense = (id: string) => {
    setUserPaused(true);
    setSelectedExpenseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleTransfer = () => {
    setUserPaused(true);
    setTransferApplied((prev) => !prev);
  };

  const handleToggleFoodLimit = () => {
    setUserPaused(true);
    setFoodLimitBoosted((prev) => !prev);
  };

  const handleTogglePlay = () => {
    const nextPaused = !isPaused;
    setUserPaused(nextPaused);
    if (!nextPaused) {
      setSelectedExpenseIds([]);
      setTransferApplied(false);
      setFoodLimitBoosted(false);
      setBeatState({
        act: activeIndex,
        beat: (demoBeat + 1) % BEATS_PER_ACT,
      });
    }
  };

  const activeAct = acts[activeIndex];

  return (
    <section
      aria-label={LANDING_COPY.stageshow.sectionLabel}
      className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label={LANDING_COPY.stageshow.tablistLabel}
          className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-1 scrollbar-hide"
          style={{ touchAction: "pan-x" }}
        >
          {acts.map((act, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={act.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`stage-tab-${act.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`stage-panel-${act.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => handleSelectStage(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={cn(
                  "landing-tactile inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3.5 text-xs font-semibold sm:text-sm",
                  selected
                    ? "bg-primary text-on-primary shadow-xs"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
                )}
              >
                <span className="font-currency text-[11px] opacity-75">
                  {act.index}
                </span>
                <span>{act.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={isPaused}
          aria-label={
            isPaused
              ? LANDING_COPY.stageshow.playLabel
              : LANDING_COPY.stageshow.pauseLabel
          }
          onClick={handleTogglePlay}
          className="landing-tactile inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-outline-variant/50 bg-surface-container-low text-on-surface hover:bg-surface-container"
        >
          {isPaused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        aria-hidden="true"
        className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface-container"
      >
        {isPlaying && (
          <div
            key={`progress-${activeAct.id}`}
            className="landing-stage-progress h-full w-full bg-primary"
          />
        )}
      </div>

      <div
        ref={panelRef}
        id={`stage-panel-${activeAct.id}`}
        role="tabpanel"
        aria-labelledby={`stage-tab-${activeAct.id}`}
        className="relative mt-4 min-h-[388px] sm:min-h-[404px]"
      >
        <div key={activeAct.id} className="landing-stage-enter h-full">
          {activeIndex === 0 && (
            <HorizonScene
              selectedExpenseIds={selectedExpenseIds}
              onToggleExpense={handleToggleExpense}
              demoBeat={demoBeat}
              isPlaying={isPlaying}
            />
          )}
          {activeIndex === 1 && (
            <WalletsScene
              transferApplied={transferApplied}
              onToggleTransfer={handleToggleTransfer}
              demoBeat={demoBeat}
              isPlaying={isPlaying}
            />
          )}
          {activeIndex === 2 && (
            <LocalImportScene demoBeat={demoBeat} isPlaying={isPlaying} />
          )}
          {activeIndex === 3 && (
            <GoalsScene demoBeat={demoBeat} isPlaying={isPlaying} />
          )}
          {activeIndex === 4 && (
            <BudgetScene
              foodLimitBoosted={foodLimitBoosted}
              onToggleFoodLimit={handleToggleFoodLimit}
              demoBeat={demoBeat}
              isPlaying={isPlaying}
            />
          )}
        </div>

        {isPlaying && cursorCoords.visible && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden sm:block"
          >
            <div
              className="absolute transition-transform duration-400 ease-out"
              style={{
                transform: `translate3d(${cursorCoords.x}px, ${cursorCoords.y}px, 0)`,
              }}
            >
              <svg
                key={`cursor-${activeIndex}-${demoBeat}`}
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                className={cn(
                  "drop-shadow-md",
                  CLICK_BEATS.has(`${activeIndex}-${demoBeat}`) &&
                    "landing-cursor-click",
                )}
              >
                <path
                  d="M5.5 3.2 19 12.1l-6.3 1.3-3.1 5.7-4.1-15.9Z"
                  fill="#0b1c30"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
