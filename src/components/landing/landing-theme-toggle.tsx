"use client";

import { Moon, MoonStar, Sun, Sunrise } from "lucide-react";
import {
  setThemePalette,
  toggleColorMode,
  useTheme,
} from "@/lib/theme";
import { LANDING_COPY } from "@/locale/landing";

export function LandingThemeToggle() {
  const { palette, mode, isCharlotte, isDark } = useTheme();

  const currentLabel = isCharlotte
    ? isDark
      ? LANDING_COPY.nav.themeLabels.charlotteDark
      : LANDING_COPY.nav.themeLabels.charlotteLight
    : isDark
      ? LANDING_COPY.nav.themeLabels.emeraldDark
      : LANDING_COPY.nav.themeLabels.emeraldLight;

  const handleCycleTheme = () => {
    if (palette === "emerald" && mode === "light") {
      toggleColorMode();
    } else if (palette === "emerald" && mode === "dark") {
      setThemePalette("charlotte");
      toggleColorMode();
    } else if (palette === "charlotte" && mode === "light") {
      toggleColorMode();
    } else {
      setThemePalette("emerald");
      toggleColorMode();
    }
  };

  return (
    <button
      type="button"
      onClick={handleCycleTheme}
      aria-label={`${LANDING_COPY.nav.themeTogglePrefix}: ${currentLabel}`}
      title={currentLabel}
      data-testid="landing-theme-toggle"
      className="landing-tactile inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
    >
      {isCharlotte ? (
        isDark ? (
          <MoonStar className="h-4 w-4 text-primary" aria-hidden="true" />
        ) : (
          <Sunrise className="h-4 w-4 text-primary" aria-hidden="true" />
        )
      ) : isDark ? (
        <Moon className="h-4 w-4 text-primary" aria-hidden="true" />
      ) : (
        <Sun className="h-4 w-4 text-primary" aria-hidden="true" />
      )}
    </button>
  );
}
