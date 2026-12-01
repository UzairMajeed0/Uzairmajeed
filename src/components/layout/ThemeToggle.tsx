"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

function apply(theme: "light" | "dark") {
  const root = document.documentElement;
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // Follow system changes until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {}
      if (!saved) document.documentElement.dataset.theme = e.matches ? "dark" : "light";
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <button
      type="button"
      data-theme-toggle
      className={`icon-btn theme-toggle relative ${className}`}
      aria-label="Toggle light and dark theme"
      onClick={() => apply(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
    >
      <Sun className="sun" size={18} strokeWidth={1.8} aria-hidden="true" />
      <Moon className="moon" size={17} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
