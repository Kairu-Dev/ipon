import "@testing-library/jest-dom";
import { beforeEach, describe, it, vi } from "vitest";
import { getFunctionName } from "convex/server";
import { renderWithAudit } from "@/test/render-audit";
import ReportsPage from "./page";

const mockUseQuery = vi.fn();
vi.mock("convex/react", () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useMutation: () => vi.fn(),
}));

describe("ReportsPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseQuery.mockImplementation((ref: unknown) => {
      const name = ref ? getFunctionName(ref as never) : "";
      if (name === "reports:getReport") {
        return {
          summary: {
            totalIncome: 30000,
            totalExpenses: 12000,
            totalSaved: 5000,
            netBalance: 18000,
            savingsRate: 17,
            netSurplusRate: 60,
            isCurrentCycle: true,
            safeToSpendPerDay: 600,
            daysLeft: 15,
          },
          insights: [],
          transactions: [],
          categories: [],
          budgetComparison: [],
          spendingByCategory: [],
          monthlyTrends: [],
          goals: [],
        };
      }
      if (name === "reports:getReportVitals") return null;
      return undefined;
    });
  });

  it("mounts loaded ReportsPage in 1 commit with zero nested-update cascades", () => {
    const { audit } = renderWithAudit("ReportsPage", <ReportsPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });
  });
});
