import "@testing-library/jest-dom";
import { beforeEach, describe, it, vi } from "vitest";
import { getFunctionName } from "convex/server";
import { renderWithAudit } from "@/test/render-audit";
import BudgetPage from "./page";

const mockUseQuery = vi.fn();
vi.mock("convex/react", () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useMutation: () => vi.fn(),
}));

vi.mock("recharts", () => ({
  PieChart: ({ children }: { children?: React.ReactNode }) => <svg data-testid="pie-chart">{children}</svg>,
  Pie: ({ children }: { children?: React.ReactNode }) => <g>{children}</g>,
  Cell: () => null,
}));

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href: string }) => (
    <a {...props}>{children}</a>
  ),
}));

describe("BudgetPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseQuery.mockImplementation((ref: unknown) => {
      const name = ref ? getFunctionName(ref as never) : "";
      if (name === "budgets:getBudgets") return [];
      if (name === "budgets:getSpentPerCategory") return {};
      if (name === "transactions:getTotals") {
        return { totalIncome: 25000, totalExpenses: 8000, remainingBalance: 17000 };
      }
      if (name === "categories:list") return [];
      if (name === "users:getCurrentUser") return { plannedNetIncome: 25000 };
      if (name === "presets:getActivePreset") return null;
      return undefined;
    });
  });

  it("mounts loaded BudgetPage in 1 commit with zero nested-update cascades", () => {
    const { audit } = renderWithAudit("BudgetPage", <BudgetPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });
  });
});
