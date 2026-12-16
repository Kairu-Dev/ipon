import "@testing-library/jest-dom";
import { act } from "@testing-library/react";
import { beforeEach, describe, it, vi } from "vitest";
import { renderWithAudit } from "@/test/render-audit";
import TransactionsPage from "./page";
import { useUIStore } from "@/store/ui-store";

vi.mock("convex/react", () => ({
  useQuery: () => [],
  useMutation: () => vi.fn(),
  usePaginatedQuery: () => ({
    results: [],
    status: "Exhausted",
    loadMore: vi.fn(),
    isLoading: false,
  }),
}));

describe("TransactionsPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useUIStore.getState().setAddTransactionModalOpen(false);
    useUIStore.getState().setSidebarCollapsed(false);
  });

  it("mounts in 1 commit with zero nested-updates and ignores unrelated UI store updates", () => {
    const { audit } = renderWithAudit("TransactionsPage", <TransactionsPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });

    audit.reset();
    act(() => {
      useUIStore.getState().setSidebarCollapsed(true);
    });
    audit.assertBudget({ maxMounts: 0, maxUpdates: 0, allowNestedUpdates: false });
  });
});
