"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

type Theme = "light" | "dark";

/**
 * Light/dark switch.
 *
 * Three states exist, not two: light, dark, and "whatever the system says",
 * which is the default and the one most people should stay on. The button
 * only ever shows two, because a three-way control in the header is a
 * question nobody asked — choosing either value simply stops following the
 * system, and clearing `figylo-theme` from storage starts again.
 *
 * Nothing renders differently per theme in the markup, so there is no
 * hydration mismatch to guard against: the button reads the attribute the
 * inline script in `layout.tsx` has already set, after mount.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const forced = document.documentElement.dataset.theme as Theme | undefined;
    setTheme(
      forced ??
        (window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark"),
    );
  }, []);

  // Follow the system while nothing has been chosen, even if it changes mid-visit.
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = (event: MediaQueryListEvent) => {
      if (!document.documentElement.dataset.theme) {
        setTheme(event.matches ? "light" : "dark");
      }
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("figylo-theme", next);
    } catch {
      // Private mode, or storage disabled. The theme still applies to this page.
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
      title={theme === "light" ? "Dark theme" : "Light theme"}
      className="inline-flex size-9 items-center justify-center rounded-lg border border-edge text-fg-muted transition-colors hover:border-edge-strong hover:text-fg"
    >
      {/*
        Both icons are rendered and swapped with CSS rather than with `theme`,
        so the correct one is right on the very first paint — before the state
        above has had a chance to resolve.
      */}
      <Icon name="sun" className="hidden size-4 dark:block" />
      <Icon name="moon" className="size-4 dark:hidden" />
    </button>
  );
}
