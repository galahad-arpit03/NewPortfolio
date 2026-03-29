"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-[60px] h-[30px] rounded-full border-2 border-[var(--border-primary)]" />;

  const isDark = theme === "dark";

  return (
    <div
      className={`theme-toggle ${isDark ? "dark" : ""}`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      role="button"
      aria-label="Toggle theme"
    >
      <span className="theme-icon sun-icon">☀️</span>
      <span className="theme-icon moon-icon">🌙</span>
    </div>
  );
}
