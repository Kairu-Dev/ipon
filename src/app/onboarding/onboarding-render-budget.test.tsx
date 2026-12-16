import "@testing-library/jest-dom";
import { beforeEach, describe, it, vi } from "vitest";
import { renderWithAudit } from "@/test/render-audit";
import OnboardingPage from "./page";

vi.mock("@/hooks/use-ensure-user", () => ({
  useEnsureUser: () => ({ isReady: true, isLoading: false, error: null, retry: vi.fn() }),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

vi.mock("convex/react", () => ({
  useQuery: () => undefined,
  useMutation: () => vi.fn(),
}));

describe("OnboardingPage render budget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
  });

  it("mounts cleanly with zero nested-update cascades", () => {
    const { audit } = renderWithAudit("OnboardingPage", <OnboardingPage />);

    audit.assertBudget({ maxMounts: 1, maxUpdates: 0, allowNestedUpdates: false });
  });
});
