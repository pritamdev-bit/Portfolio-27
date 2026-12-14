"use client";

import { useEffect, useRef, useState } from "react";
import PaperTooltip from "./PaperTooltip";

export default function EmailLink({ href, className, compact, children }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function openMail(event) {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(href.slice("mailto:".length));
      clearTimeout(timer.current);
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      // Still open the mail app if clipboard access is blocked.
      setCopied(false);
    }
    window.location.assign(href);
  }

  return (
    <a className={className} href={href} aria-label="Email" onClick={openMail}>
      <PaperTooltip label={compact ? null : "Email"} message={copied ? "Mail copied" : ""}>
        {children}
      </PaperTooltip>
    </a>
  );
}
