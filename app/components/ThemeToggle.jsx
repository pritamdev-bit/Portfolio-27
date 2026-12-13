"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import styles from "./Header.module.css";
import shared from "./Sketch.module.css";

function syncThemeColor() {
  const color = getComputedStyle(document.documentElement)
    .getPropertyValue("--desk")
    .trim();
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", color);
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // The layout applies the saved theme before the first paint.
    setDark(document.documentElement.dataset.theme === "dark");
    syncThemeColor();
  }, []);

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(theme === "dark");
    syncThemeColor();

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The switch still works when storage is unavailable.
    }
  }

  return (
    <button
      className={shared.iconButton}
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={dark}
    >
      <FiMoon className={styles.moon} aria-hidden="true" />
      <FiSun className={styles.sun} aria-hidden="true" />
    </button>
  );
}
