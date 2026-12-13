"use client";

import {
  ArrowLeftRight,
  CheckCircle2,
  FileSpreadsheet,
  PlusCircle,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { PaydayHorizonRing } from "@/components/dashboard/payday-horizon-ring";
import { LANDING_COPY } from "@/locale/landing";
import { cn } from "@/lib/utils";

function formatPesoWhole(value: number): string {
  return `₱${Math.round(value).toLocaleString("en-PH")}`;
}

interface HorizonSceneProps {
  selectedExpenseIds: string[];
  onToggleExpense: (id: string) => void;
  demoBeat: number;
  isPlaying: boolean;
}

export function HorizonScene({
  selectedExpenseIds,
  onToggleExpense,
  demoBeat,
  isPlaying,
}: HorizonSceneProps) {
  const { horizon } = LANDING_COPY.stageshow;

  const autoExpenseIds: string[] = isPlaying
    ? demoBeat >= 2
      ? [horizon.sampleExpenses[0].id, horizon.sampleExpenses[1].id]
      : demoBeat === 1
        ? [horizon.sampleExpenses[0].id]
        : []
    : [];

  const effectiveExpenseIds =
    selectedExpenseIds.length > 0 ? selectedExpenseIds : autoExpenseIds;

  const deducted = horizon.sampleExpenses.reduce(
    (sum, item) => (effectiveExpenseIds.includes(item.id) ? sum + item.amount : sum),
    0,
  );
  const remaining = Math.max(0, horizon.baseRemaining - deducted);
  const dailySafe = Math.round(remaining / horizon.daysLeft);
  const adjustedPct = Math.max(
    12,
    Math.round((remaining / horizon.baseRemaining) * horizon.baseProgressPct),
  );
  const spentTotal = 6665 + deducted;

  const recentEntries = [
    ...(effectiveExpenseIds.includes("iced-coffee")
      ? [
          {
            id: "log-coffee",
            title: "Iced Coffee",
            wallet: "Cash",
            amount: "-₱89",
            isNew: true,
          },
        ]
      : []),
    ...(effectiveExpenseIds.includes("jeep-lunch")
      ? [
          {
            id: "log-lunch",
            title: "Jeep & Lunch",
            wallet: "GCash",
            amount: "-₱145",
            isNew: true,
          },
        ]
      : []),
    {
      id: "log-base-1",
      title: "MRT-3 Beep Reload",
      wallet: "GCash",
      amount: "-₱200",
      isNew: false,
    },
  ].slice(0, 2);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="horizon-hero-card rounded-2xl bg-primary p-4 text-on-primary shadow-sm sm:p-5">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <p className="horizon-hero-label text-xs font-semibold tracking-wide text-on-primary/85">
              {horizon.cycleLabel}
            </p>
            <p className="mt-2.5 text-xs font-medium text-on-primary/85">
              {horizon.dailyLabel}
            </p>
            <p
              key={`daily-${dailySafe}`}
              className="horizon-hero-amount landing-toast-enter mt-0.5 font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-[2.45rem]"
            >
              {formatPesoWhole(dailySafe)}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-primary/90">
              <span>{horizon.remainingLabel}:</span>
              <span className="font-currency font-bold tabular-nums">
                {formatPesoWhole(remaining)}
              </span>
            </div>
          </div>

          <div data-demo-target="0-0" className="shrink-0">
            <PaydayHorizonRing
              progressPct={adjustedPct}
              daysLeft={horizon.daysLeft}
              timelineLabel={horizon.timelineAriaLabel}
              daysShortLabel={horizon.daysShortLabel}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-on-primary/20 pt-3 text-xs">
          <div>
            <p className="text-on-primary/75">Income</p>
            <p className="font-currency font-bold tabular-nums">₱15,000</p>
          </div>
          <div>
            <p className="text-on-primary/75">Spent</p>
            <p
              key={`spent-${spentTotal}`}
              className="landing-toast-enter font-currency font-bold tabular-nums"
            >
              {formatPesoWhole(spentTotal)}
            </p>
          </div>
          <div>
            <p className="text-on-primary/75">Saved</p>
            <p className="font-currency font-bold tabular-nums">₱3,000</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs text-on-surface-variant">
          <span className="font-semibold text-on-surface">{horizon.tryPrompt}</span>
          {selectedExpenseIds.length > 0 && (
            <span className="font-medium text-primary">{horizon.resetNote}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {horizon.sampleExpenses.map((chip, idx) => {
            const active = effectiveExpenseIds.includes(chip.id);
            const justClickedByDemo =
              isPlaying &&
              selectedExpenseIds.length === 0 &&
              demoBeat === idx + 1;
            return (
              <button
                key={chip.id}
                type="button"
                data-demo-target={`0-${idx + 1}`}
                aria-pressed={selectedExpenseIds.includes(chip.id)}
                onClick={() => onToggleExpense(chip.id)}
                className={cn(
                  "landing-tactile inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold sm:text-sm",
                  active
                    ? "border-primary bg-primary text-on-primary shadow-xs"
                    : "border-outline-variant/60 bg-surface-container-low text-on-surface hover:border-primary/50 hover:bg-surface-container",
                  justClickedByDemo && "landing-btn-click",
                )}
              >
                <PlusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-outline-variant/40 bg-surface-container-low/60 px-3.5 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
            Logged Today
          </p>
          <ul className="mt-1.5 divide-y divide-outline-variant/30">
            {recentEntries.map((entry) => (
              <li
                key={entry.id}
                className={cn(
                  "flex items-center justify-between gap-2 py-1.5 text-xs",
                  entry.isNew && "landing-toast-enter",
                )}
              >
                <span className="flex items-center gap-2 font-semibold text-on-surface">
                  <ReceiptText
                    className="h-3.5 w-3.5 text-primary"
                    aria-hidden="true"
                  />
                  <span>{entry.title}</span>
                  <span className="font-normal text-on-surface-variant">
                    · {entry.wallet}
                  </span>
                </span>
                <span className="font-currency font-bold text-on-surface tabular-nums">
                  {entry.amount}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

interface WalletsSceneProps {
  transferApplied: boolean;
  onToggleTransfer: () => void;
  demoBeat: number;
  isPlaying: boolean;
}

export function WalletsScene({
  transferApplied,
  onToggleTransfer,
  demoBeat,
  isPlaying,
}: WalletsSceneProps) {
  const { wallets } = LANDING_COPY.stageshow;
  const effectiveTransfer = transferApplied || (isPlaying && demoBeat >= 1);
  const transferSettled = transferApplied || (isPlaying && demoBeat >= 2);

  const rows = wallets.items.map((item) => {
    let balance = item.baseBalance;
    if (effectiveTransfer && item.id === "gcash") {
      balance += wallets.transferAmount;
    } else if (effectiveTransfer && item.id === "bpi") {
      balance -= wallets.transferAmount;
    }
    return { ...item, balance };
  });
  const totalWalletBalance = rows.reduce((sum, item) => sum + item.balance, 0);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3 border-b border-outline-variant/35 pb-3.5">
        <div>
          <p className="text-xs font-semibold text-on-surface-variant">
            {wallets.heading}
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-on-surface tabular-nums sm:text-3xl">
            {formatPesoWhole(totalWalletBalance)}
          </p>
          <p className="text-xs text-on-surface-variant">{wallets.totalLabel}</p>
        </div>
        <span
          key={transferSettled ? "settled" : "ready"}
          data-demo-target="1-2"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
            transferSettled
              ? "landing-toast-enter bg-primary text-on-primary"
              : "bg-surface-container-low text-primary",
          )}
        >
          <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
          {wallets.driftBadge}
        </span>
      </div>

      <ul className="space-y-2">
        {rows.map((wallet) => {
          const isGcashMoved = effectiveTransfer && wallet.id === "gcash";
          const isBpiMoved = effectiveTransfer && wallet.id === "bpi";
          const highlighted = isGcashMoved || isBpiMoved;
          return (
            <li
              key={wallet.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors duration-200",
                highlighted
                  ? "border-primary/30 bg-surface-container-low"
                  : "border-outline-variant/30 bg-surface-container-lowest",
              )}
            >
              <div className="min-w-0">
                <p className="font-semibold text-on-surface">{wallet.name}</p>
                <p className="text-xs text-on-surface-variant">{wallet.kind}</p>
              </div>
              <div className="flex items-center gap-2">
                {isGcashMoved && (
                  <span className="landing-toast-enter rounded-md bg-primary/15 px-1.5 py-0.5 text-[11px] font-bold text-primary">
                    +₱500
                  </span>
                )}
                {isBpiMoved && (
                  <span className="landing-toast-enter rounded-md bg-surface-container-high px-1.5 py-0.5 text-[11px] font-bold text-on-surface-variant">
                    -₱500
                  </span>
                )}
                <span
                  className={cn(
                    "font-currency text-base font-bold tabular-nums",
                    highlighted ? "text-primary" : "text-on-surface",
                  )}
                >
                  {formatPesoWhole(wallet.balance)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          data-demo-target="1-1"
          aria-pressed={transferApplied}
          onClick={onToggleTransfer}
          className={cn(
            "landing-tactile inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold sm:text-sm",
            effectiveTransfer
              ? "border-primary bg-primary text-on-primary"
              : "border-outline-variant/60 bg-surface-container-low text-on-surface hover:border-primary/50 hover:bg-surface-container",
            isPlaying && !transferApplied && demoBeat === 1 && "landing-btn-click",
          )}
        >
          <ArrowLeftRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {transferApplied
              ? wallets.transferButtonActive
              : wallets.transferButtonDefault}
          </span>
        </button>
        <p className="text-xs leading-relaxed text-on-surface-variant">
          {wallets.transferNote}
        </p>
      </div>
    </div>
  );
}

interface LocalImportSceneProps {
  demoBeat: number;
  isPlaying: boolean;
}

export function LocalImportScene({
  demoBeat,
  isPlaying,
}: LocalImportSceneProps) {
  const { localImport } = LANDING_COPY.stageshow;
  const isScanning = isPlaying && demoBeat === 0;
  const isReviewReady = !isPlaying || demoBeat >= 1;
  const isSaved = isPlaying && demoBeat >= 2;
  const scanPct = isScanning ? 45 : 100;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/35 pb-3">
        <div>
          <p className="text-sm font-bold text-on-surface">
            {localImport.heading}
          </p>
          <p className="mt-0.5 text-xs text-on-surface-variant">
            {isScanning
              ? "Reading BPI_Statement.csv & receipt photo locally..."
              : localImport.summaryLine}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-low px-3 py-1 text-xs font-semibold text-primary">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {localImport.privacyBadge}
        </span>
      </div>

      <div
        data-demo-target="2-0"
        className="rounded-xl border border-dashed border-outline-variant/70 bg-surface-container-low/70 p-3"
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-2 font-semibold text-on-surface">
            <FileSpreadsheet
              className="h-4 w-4 text-primary"
              aria-hidden="true"
            />
            <span>BPI_Statement.csv · Receipt_Jollibee.jpg</span>
          </span>
          <span className="font-currency font-bold text-primary">
            {isScanning ? "Parsing..." : "Parsed"}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${scanPct}%` }}
          />
        </div>
      </div>

      <ul data-demo-target="2-1" className="space-y-2">
        {localImport.items.map((row) => (
          <li
            key={row.id}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-all duration-200",
              isReviewReady ? "opacity-100" : "opacity-45",
              isSaved
                ? "border-primary/30 bg-surface-container-low"
                : "border-outline-variant/30 bg-surface-container-lowest",
            )}
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-on-surface">
                {row.merchant}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                <span className="rounded-md bg-surface-container-low px-2 py-0.5 font-medium text-on-surface">
                  {row.category}
                </span>
                <span>{row.source}</span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-currency text-sm font-bold text-on-surface tabular-nums">
                {row.amount}
              </span>
              <CheckCircle2
                className={cn(
                  "h-4 w-4 transition-opacity duration-200",
                  isSaved
                    ? "text-primary opacity-100"
                    : isReviewReady
                      ? "text-primary/60 opacity-85"
                      : "opacity-25",
                )}
                aria-hidden="true"
              />
            </div>
          </li>
        ))}
      </ul>

      <div
        key={`import-bar-${isSaved ? "hit" : "idle"}`}
        data-demo-target="2-2"
        className={cn(
          "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors duration-200",
          isSaved
            ? "landing-btn-click bg-primary text-on-primary"
            : "bg-surface-container-low text-on-surface",
        )}
      >
        <span>
          {isSaved
            ? "3 transactions approved & saved to ledger"
            : "Review staged rows before saving · 0 KB uploaded"}
        </span>
        <span className="shrink-0 font-currency font-bold">
          {isSaved ? "Saved" : "3 ready"}
        </span>
      </div>
    </div>
  );
}

interface GoalsSceneProps {
  demoBeat: number;
  isPlaying: boolean;
}

export function GoalsScene({ demoBeat, isPlaying }: GoalsSceneProps) {
  const { goals } = LANDING_COPY.stageshow;
  const boostApplied = isPlaying && demoBeat >= 1;
  const alertPulse = isPlaying && demoBeat >= 2;
  const goalPct = boostApplied ? 80 : goals.goalPct;
  const goalProgressText = boostApplied
    ? "₱20,000 of ₱25,000"
    : goals.goalProgressText;

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div
        data-demo-target="3-1"
        className="rounded-2xl bg-surface-container-low p-4 sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
            <p className="text-sm font-bold text-on-surface">
              {goals.goalHeading}
            </p>
          </div>
          <span className="font-currency text-sm font-extrabold text-primary tabular-nums">
            {goalPct}%
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p className="font-display text-xl font-extrabold text-on-surface tabular-nums">
            {goalProgressText}
          </p>
          {boostApplied && (
            <span className="landing-toast-enter rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-on-primary">
              +₱1,500 quick deposit
            </span>
          )}
        </div>

        <div
          role="progressbar"
          aria-valuenow={goalPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={goals.goalHeading}
          className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-surface-container-high"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${goalPct}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-on-surface-variant">{goals.goalNote}</p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-on-surface-variant">
          {goals.budgetsHeading}
        </p>
        {goals.budgets.map((budget) => {
          const isFoodAlert = alertPulse && budget.status === "warning";
          const pct =
            isPlaying && demoBeat === 0 && budget.status === "warning"
              ? 76
              : budget.pct;
          return (
            <div
              key={budget.id}
              data-demo-target={budget.status === "warning" ? "3-2" : undefined}
              className={cn(
                "space-y-1.5 rounded-xl p-2 transition-colors duration-200",
                isFoodAlert && "bg-surface-container-low/90",
              )}
            >
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-on-surface">
                  {budget.category}
                </span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    budget.status === "warning" ? "text-warning" : "text-primary",
                  )}
                >
                  {budget.badge}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-500 ease-out",
                    budget.status === "warning" ? "bg-warning" : "bg-primary",
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-on-surface-variant tabular-nums">
                {budget.spent} / {budget.limit}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface BudgetSceneProps {
  foodLimitBoosted: boolean;
  onToggleFoodLimit: () => void;
  demoBeat: number;
  isPlaying: boolean;
}

const MINI_RING_SIZE = 76;
const MINI_RING_STROKE = 7;
const MINI_RING_RADIUS = (MINI_RING_SIZE - MINI_RING_STROKE) / 2 - 2;
const MINI_RING_CIRCUMFERENCE = 2 * Math.PI * MINI_RING_RADIUS;

export function BudgetScene({
  foodLimitBoosted,
  onToggleFoodLimit,
  demoBeat,
  isPlaying,
}: BudgetSceneProps) {
  const { budget } = LANDING_COPY.stageshow;
  const effectiveBoost = foodLimitBoosted || (isPlaying && demoBeat >= 1);
  const justClickedByDemo = isPlaying && !foodLimitBoosted && demoBeat === 1;

  const monthlyIncome = budget.monthlyIncome;
  const rows = budget.categories.map((cat) => {
    const limit =
      cat.id === "bud-food" && effectiveBoost
        ? cat.baseLimit + 500
        : cat.baseLimit;
    const pct = Math.min(100, Math.round((cat.spentAmount / limit) * 100));
    const isWarning = pct >= 80 && pct < 100;
    return { ...cat, limit, pct, isWarning };
  });

  const allocatedTotal = rows.reduce((sum, r) => sum + r.limit, 0);
  const allocatedPct = Math.min(
    100,
    Math.round((allocatedTotal / monthlyIncome) * 100),
  );
  const dashOffset = MINI_RING_CIRCUMFERENCE * (1 - allocatedPct / 100);

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-container-low p-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold text-on-surface-variant">
              {budget.heading}
            </p>
            <span className="rounded-full bg-surface-container-lowest px-2.5 py-0.5 text-[11px] font-semibold text-primary">
              {budget.presetBadge}
            </span>
          </div>
          <p className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-on-surface tabular-nums">
            {formatPesoWhole(allocatedTotal)}
          </p>
          <p className="text-xs text-on-surface-variant">{budget.incomeText}</p>
        </div>

        <div
          role="progressbar"
          aria-valuenow={allocatedPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={budget.ringAriaLabel}
          data-testid="budget-mini-circle"
          className="relative inline-flex h-[76px] w-[76px] shrink-0 items-center justify-center text-primary"
        >
          <svg
            viewBox={`0 0 ${MINI_RING_SIZE} ${MINI_RING_SIZE}`}
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={MINI_RING_SIZE / 2}
              cy={MINI_RING_SIZE / 2}
              r={MINI_RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={MINI_RING_STROKE}
              className="opacity-20"
            />
            <circle
              cx={MINI_RING_SIZE / 2}
              cy={MINI_RING_SIZE / 2}
              r={MINI_RING_RADIUS}
              fill="none"
              stroke="currentColor"
              strokeWidth={MINI_RING_STROKE}
              strokeLinecap="round"
              strokeDasharray={MINI_RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-400 ease-out"
            />
          </svg>
          <span className="absolute font-currency text-sm font-extrabold text-on-surface tabular-nums">
            {allocatedPct}%
          </span>
        </div>
      </div>

      <ul className="space-y-2">
        {rows.map((row) => {
          const isFood = row.id === "bud-food";
          return (
            <li
              key={row.id}
              data-demo-target={row.id === "bud-commute" ? "4-2" : undefined}
              className={cn(
                "rounded-xl border px-3.5 py-2.5 transition-colors duration-200",
                isFood && effectiveBoost
                  ? "border-primary/35 bg-surface-container-low"
                  : "border-outline-variant/30 bg-surface-container-lowest",
              )}
            >
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-on-surface">
                  {row.category}
                </span>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    row.isWarning ? "text-warning" : "text-primary",
                  )}
                >
                  {row.pct}% ·{" "}
                  {row.pct >= 100
                    ? "Fixed"
                    : row.isWarning
                      ? "Near limit"
                      : "On track"}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-400 ease-out",
                    row.isWarning ? "bg-warning" : "bg-primary",
                  )}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-on-surface-variant tabular-nums">
                {formatPesoWhole(row.spentAmount)} / {formatPesoWhole(row.limit)}
              </p>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        data-demo-target="4-1"
        aria-pressed={foodLimitBoosted}
        onClick={onToggleFoodLimit}
        className={cn(
          "landing-tactile inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold sm:text-sm",
          effectiveBoost
            ? "border-primary bg-primary text-on-primary"
            : "border-outline-variant/60 bg-surface-container-low text-on-surface hover:border-primary/50 hover:bg-surface-container",
          justClickedByDemo && "landing-btn-click",
        )}
      >
        <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {foodLimitBoosted
            ? budget.adjustButtonActive
            : budget.adjustButtonDefault}
        </span>
      </button>
    </div>
  );
}
