"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./PaperTooltip.module.css";

export default function PaperTooltip({ label, children, message }) {
  const note = useRef(null);

  useLayoutEffect(() => {
    if (message) positionNote();
  }, [message]);

  function positionNote() {
    const icon = note.current.parentElement;
    const rect = icon.getBoundingClientRect();
    const dialog = icon.closest("dialog")?.getBoundingClientRect();
    const bottom = dialog?.bottom ?? document.documentElement.clientHeight;
    const left = (dialog?.left ?? 0) + 6;
    const right = (dialog?.right ?? document.documentElement.clientWidth) - 6;
    const start = rect.left + (rect.width - note.current.offsetWidth) / 2;
    const clamped = Math.max(left, Math.min(start, right - note.current.offsetWidth));

    note.current.style.setProperty("--shift", `${clamped - start}px`);
    note.current.toggleAttribute("data-above", bottom - rect.bottom < note.current.offsetHeight + 10);
  }

  return (
    <span className={styles.trigger} onPointerEnter={positionNote}>
      {children}
      <span ref={note} className={styles.note} data-visible={message || undefined}
        hidden={!label && !message} aria-hidden={!message} role={message ? "status" : undefined} translate="no">
        {message || label}
      </span>
    </span>
  );
}
