"use client";

import { useLayoutEffect, useRef } from "react";
import Navigation from "./Navigation";
import SelectionMarker from "./SelectionMarker";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const syncTear = () => {
      header.toggleAttribute("data-torn", window.scrollY > 0);
    };
    syncTear();
    window.addEventListener("scroll", syncTear, { passive: true });
    return () => window.removeEventListener("scroll", syncTear);
  }, []);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.tear} aria-hidden="true" />
      <Navigation label="Main" />
      <ThemeToggle />
      <SelectionMarker />
    </header>
  );
}
