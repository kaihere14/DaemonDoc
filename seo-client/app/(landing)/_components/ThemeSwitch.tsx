/*
 * From Uiverse.io by Bodyhc - https://uiverse.io/Bodyhc/light-lion-39
 * MIT License, Copyright (c) Bodyhc (Abdullah Soliman)
 */
"use client";

import { useSyncExternalStore } from "react";
import styles from "./ThemeSwitch.module.css";

type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "daemondoc:theme";

function readTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Light/dark switch. It records the choice and sets `data-theme` on <html>,
 * which globals.css turns into the light look.
 */
export default function ThemeSwitch({
  className = "",
}: {
  className?: string;
}) {
  // The server always renders dark, so the first paint matches.
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark");

  const toggle = (light: boolean, from: HTMLElement) => {
    const next: Theme = light ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
    const apply = () => {
      document.documentElement.dataset.theme = next;
      window.dispatchEvent(new Event(CHANGE_EVENT));
    };

    // Reveal the new theme in a circle growing out of the switch, where the
    // browser supports it and motion is welcome.
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }
    const box = from.getBoundingClientRect();
    root.style.setProperty("--theme-x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--theme-y", `${box.top + box.height / 2}px`);
    document.startViewTransition(apply);
  };

  return (
    <span className={`${styles.wrap} ${className}`}>
      <input
        type="checkbox"
        role="switch"
        aria-label="Light mode"
        checked={theme === "light"}
        onChange={(event) => toggle(event.target.checked, event.target)}
        className={styles.switch}
      />
    </span>
  );
}
