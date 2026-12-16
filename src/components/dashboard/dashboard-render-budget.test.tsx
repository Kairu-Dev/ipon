import "@testing-library/jest-dom";
import { act, fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getFunctionName } from "convex/server";
import { renderWithAudit } from "@/test/render-audit";
import { DashboardShell } from "./dashboard-shell";
import DashboardPage from "@/app/dashboard/page";
import { useUIStore } from "@/store/ui-store";
import { useImportStudioStore } from "@/store/import-studio-store";

const mockUseConvexAuth = vi.fn();
const mockUseQuery = vi.fn();
vi.mock("convex/react", () => ({
  useConvexAuth: () => mockUseConvexAuth(),
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useMutation: () => vi.fn(),
  useAction: () => vi.fn(),
}));

vi.mock("@/hooks/use-ensure-user", () => ({
  useEnsureUser: () => ({ isReady: true, isLoading: false }),
}));

vi.mock("@clerk/nextjs", () => ({
  useClerk: () => ({ signOut: vi.fn() }),
  useAuth: () => ({ isLoaded: true, isSignedIn: true }),
  useUser: () => ({
    isLoaded: true,
    user: {
      fullName: "Kyle Soliman",
      primaryEmailAddress: { emailAddress: "kyle@example.com" },
      imageUrl: "https://example.com/avatar.jpg",
    },
  }),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => "/dashboard",
}));

vi.mock("next/link", () => ({
  default: ({ children, ...props }: { children: React.ReactNode; href: string }) => (
    <a {...props}>{children}</a>
  ),
}));

describe("Dashboard render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    useUIStore.getState().setSidebarCollapsed(false);
    useUIStore.getState().setAddTransactionModalOpen(false);
    useUIStore.getState().setContributeGoalPanelOpen(false);
    useUIStore.getState().setCreateGoalModalOpen(false);
    useImportStudioStore.getState().clearAll();
    mockUseConvexAuth.mockReturnValue({ isAuthenticated: true, isLoading: false });
    mockUseQuery.mockImplementation((ref: unknown) => {
      if (ref && getFunctionName(ref as never) === "users:getCurrentUser") {
        return { name: "Kyle Soliman", onboardingStatus: "done" };
      }
      return undefined;
    });
  });

  it("mounts DashboardShell in 1 commit with zero nested-updates and keeps toggle updates <= 1", () => {
    const { audit } = renderWithAudit(
      "DashboardShell",
      <DashboardShell>
        <div>Dashboard Content</div>
      </DashboardShell>
    );

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });

    audit.reset();
    fireEvent.click(screen.getByTestId("sidebar-collapse-toggle"));
    audit.assertBudget({ maxMounts: 0, maxUpdates: 1, allowNestedUpdates: false });

    audit.reset();
    fireEvent.click(screen.getByRole("button", { name: /More/i }));
    audit.assertBudget({ maxMounts: 0, maxUpdates: 1, allowNestedUpdates: false });
  });

  it("mounts DashboardPage without nested-update cascades and stays isolated from unrelated UI store updates", () => {
    const { audit } = renderWithAudit("DashboardPage", <DashboardPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 1, allowNestedUpdates: false });

    audit.reset();
    act(() => {
      useUIStore.getState().setSidebarCollapsed(true);
    });
    audit.assertBudget({ maxMounts: 0, maxUpdates: 0, allowNestedUpdates: false });
  });

  // dashboard-render-budget: preserve AddTransactionModal studio handoff while modal is hidden
  it("keeps AddTransactionModal mounted during an active Statement Rule Studio session", () => {
    renderWithAudit(
      "DashboardShellStudioHandoff",
      <DashboardShell>
        <div>Dashboard Content</div>
      </DashboardShell>
    );

    act(() => {
      useImportStudioStore.getState().setSession({
        rows: [],
        rawLines: [],
        files: {},
        categories: [],
        defaultPaymentMethod: "GCash",
      });
    });

    act(() => {
      useUIStore.getState().setAddTransactionModalOpen(true);
      useImportStudioStore.getState().setResult({ rows: [], rawLines: [] });
    });

    expect(useImportStudioStore.getState().result).toBeNull();
    expect(useImportStudioStore.getState().session).toBeNull();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
