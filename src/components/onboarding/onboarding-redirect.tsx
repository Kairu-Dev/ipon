"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";

export function OnboardingRedirect({ enabled = true }: { enabled?: boolean }) {
  const router = useRouter();
  const currentUser = useQuery(api.users.getCurrentUser, enabled ? {} : "skip");

  useEffect(() => {
    if (currentUser?.onboardingStatus === "pending") {
      router.replace("/onboarding");
    }
  }, [currentUser?.onboardingStatus, router]);

  return null;
}
