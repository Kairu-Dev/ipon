import "@testing-library/jest-dom";
import { act } from "@testing-library/react";
import { beforeEach, describe, it, vi } from "vitest";
import { renderWithAudit } from "@/test/render-audit";
import SavingsGoalsPage from "./page";
import { useUIStore } from "@/store/ui-store";

const mockUseQuery = vi.fn();
vi.mock("convex/react", () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useMutation: () => vi.fn(),
}));

describe("SavingsGoalsPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useUIStore.getState().setCreateGoalModalOpen(false);
    useUIStore.getState().setContributeGoalPanelOpen(false);
    useUIStore.getState().setDeletingGoalId(null);
    useUIStore.getState().setSidebarCollapsed(false);
    mockUseQuery.mockReturnValue([]);
  });

  it("mounts in 1 commit with zero nested-updates and ignores unrelated UI store updates", () => {
    const { audit } = renderWithAudit("SavingsGoalsPage", <SavingsGoalsPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });

    audit.reset();
    act(() => {
      useUIStore.getState().setSidebarCollapsed(true);
    });
    audit.assertBudget({ maxMounts: 0, maxUpdates: 0, allowNestedUpdates: false });
  });
});
