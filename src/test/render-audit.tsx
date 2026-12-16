import { Profiler, type ProfilerOnRenderCallback, type ReactElement } from "react";
import { render, type RenderOptions, type RenderResult } from "@testing-library/react";

export interface RenderCommit {
  phase: "mount" | "update" | "nested-update";
  actualDuration: number;
  baseDuration: number;
}

export interface RenderBudget {
  maxMounts?: number;
  maxUpdates?: number;
  allowNestedUpdates?: boolean;
}

export interface RenderAudit {
  readonly mounts: number;
  readonly updates: number;
  readonly nestedUpdates: number;
  readonly total: number;
  readonly commits: readonly RenderCommit[];
  reset: () => void;
  assertBudget: (budget: RenderBudget) => void;
}

export type RenderWithAuditResult = RenderResult & {
  audit: RenderAudit;
};

/**
 * Wraps a React element in `<React.Profiler>` for deterministic render-count
 * and nested-update assertions in tests without modifying production code.
 */
export function renderWithAudit(
  id: string,
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">
): RenderWithAuditResult {
  let mounts = 0;
  let updates = 0;
  let nestedUpdates = 0;
  let commits: RenderCommit[] = [];

  const onRender: ProfilerOnRenderCallback = (_id, phase, actualDuration, baseDuration) => {
    if (phase === "mount") mounts += 1;
    else if (phase === "update") updates += 1;
    else if (phase === "nested-update") nestedUpdates += 1;

    commits.push({ phase, actualDuration, baseDuration });

    if (process.env.DEBUG_RENDER_AUDIT === "1") {
      console.info(
        `[RenderAudit:${id}] #${commits.length} phase=${phase} actual=${actualDuration.toFixed(2)}ms`
      );
    }
  };

  const result = render(
    <Profiler id={id} onRender={onRender}>
      {ui}
    </Profiler>,
    options
  );

  const audit: RenderAudit = {
    get mounts() {
      return mounts;
    },
    get updates() {
      return updates;
    },
    get nestedUpdates() {
      return nestedUpdates;
    },
    get total() {
      return mounts + updates + nestedUpdates;
    },
    get commits() {
      return commits;
    },
    reset() {
      mounts = 0;
      updates = 0;
      nestedUpdates = 0;
      commits = [];
    },
    assertBudget({ maxMounts, maxUpdates, allowNestedUpdates = false }: RenderBudget) {
      const failures: string[] = [];

      if (!allowNestedUpdates && nestedUpdates > 0) {
        failures.push(`nested-updates=${nestedUpdates} (expected 0)`);
      }
      if (maxMounts !== undefined && mounts > maxMounts) {
        failures.push(`mounts=${mounts} (max ${maxMounts})`);
      }
      if (maxUpdates !== undefined && updates > maxUpdates) {
        failures.push(`updates=${updates} (max ${maxUpdates})`);
      }

      if (failures.length > 0) {
        throw new Error(
          `RenderAudit[${id}] budget exceeded: ${failures.join(", ")}`
        );
      }
    },
  };

  return { ...result, audit };
}
