"use client";

import { useEffect, useRef } from "react";
import styles from "./SelectionMarker.module.css";

// Measure text fragments only. A range across whole elements also includes
// their boxes, images and the space between columns.
function selectedLines(root, selection) {
  const lines = [];
  const scope = root.closest("header, dialog");
  const ancestor = selection.commonAncestorContainer;
  const start = ancestor.nodeType === Node.TEXT_NODE ? ancestor.parentElement : ancestor;
  const walker = document.createTreeWalker(root.contains(start) ? start : root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let previousParent;

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.data.trim() || !selection.intersectsNode(node)) continue;
    const parent = node.parentElement;
    if (parent.closest('svg, [aria-hidden="true"]')) continue;
    if (parent.closest("header, dialog") !== scope) continue;
    // A visually hidden skip link still has measurable text inside its 1px box.
    if (parent.getBoundingClientRect().width <= 1) continue;

    range.setStart(node, node === selection.startContainer ? selection.startOffset : 0);
    range.setEnd(node, node === selection.endContainer ? selection.endOffset : node.length);
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue;
      const previous = lines.at(-1);
      // Inline values can be separated by a whitespace-only text node.
      if (
        previousParent === parent &&
        previous.top === rect.top &&
        Math.abs(previous.right - rect.left) < rect.height * 0.45
      ) {
        previous.width = rect.right - previous.left;
      } else {
        lines.push(rect);
      }
      previousParent = parent;
    }
  }
  return lines;
}

// Each layer moves with its own paper, including the sticky strip and dialogs.
export default function SelectionMarker() {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    const root = layer.parentElement;
    const forcedColors = window.matchMedia("(forced-colors: active)");

    function paint() {
      const selection = window.getSelection();
      const range = selection?.rangeCount && !selection.isCollapsed && selection.getRangeAt(0);
      if (!range || forcedColors.matches || !range.intersectsNode(root) || !layer.clientWidth) {
        if (layer.firstChild) layer.replaceChildren();
        return;
      }

      const origin = layer.getBoundingClientRect();
      const strokes = selectedLines(root, range).map(({ left, top, width, height }) => {
        const stroke = document.createElement("span");
        stroke.style.left = `${left - origin.left - 3}px`;
        stroke.style.top = `${top - origin.top + height * 0.08}px`;
        stroke.style.width = `${width + 6}px`;
        stroke.style.height = `${height * 0.84}px`;
        return stroke;
      });
      layer.replaceChildren(...strokes);
    }

    const observer = new ResizeObserver(paint);
    observer.observe(layer);
    document.addEventListener("selectionchange", paint);
    forcedColors.addEventListener("change", paint);
    return () => {
      observer.disconnect();
      document.removeEventListener("selectionchange", paint);
      forcedColors.removeEventListener("change", paint);
    };
  }, []);

  return <div ref={ref} className={styles.layer} aria-hidden="true" />;
}
