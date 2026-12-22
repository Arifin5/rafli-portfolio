"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => void;
};

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const doc = document as ViewTransitionDocument;

    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }

    doc.startViewTransition(() => {
      setTheme(nextTheme);
    });
  };

  if (!mounted) {
    return (
      <button
        aria-label="Change theme"
        className="h-10 w-10 rounded-full border border-[var(--border)]"
      />
    );
  }

  return (
    <button
      onClick={handleThemeToggle}
      aria-label="Toggle theme"
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:scale-110 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95"
    >
      <span className="transition-transform duration-500 group-hover:rotate-12">
        {theme === "dark" ? (
          <Sun size={18} className="transition-all duration-300" />
        ) : (
          <Moon size={18} className="transition-all duration-300" />
        )}
      </span>
    </button>
  );
}
