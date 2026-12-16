import "@testing-library/jest-dom";
import { beforeEach, describe, it, vi } from "vitest";
import { getFunctionName } from "convex/server";
import { renderWithAudit } from "@/test/render-audit";
import ChatPage from "./page";

const mockUseQuery = vi.fn();
vi.mock("convex/react", () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useAction: () => vi.fn(),
  useMutation: () => vi.fn(),
}));

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href: string }) => (
    <a {...props}>{children}</a>
  ),
}));

describe("ChatPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Element.prototype.scrollIntoView = vi.fn();
    mockUseQuery.mockImplementation((ref: unknown) => {
      const name = ref ? getFunctionName(ref as never) : "";
      if (name === "chat:getChatHistory") return [];
      if (name === "budgets:getSpentPerCategory") return {};
      if (name === "budgets:getBudgets") return [];
      if (name === "transactions:getTotals") {
        return { totalIncome: 20000, totalExpenses: 5000, remainingBalance: 15000 };
      }
      if (name === "transactions:getTransactions") return { page: [], isDone: true };
      if (name === "goals:getGoals") return [];
      return undefined;
    });
  });

  it("mounts loaded ChatPage with zero nested-update cascades", () => {
    const { audit } = renderWithAudit("ChatPage", <ChatPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 1, allowNestedUpdates: false });
  });
});
