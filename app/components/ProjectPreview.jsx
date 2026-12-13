"use client";

import ColorSketch from "./ColorSketch";
import { useRef } from "react";
import { FiX } from "react-icons/fi";
import styles from "./Projects.module.css";
import shared from "./Sketch.module.css";

export default function ProjectPreview({
  name,
  description,
  image,
  color,
  stack,
  children,
}) {
  const dialog = useRef(null);

  return (
    <>
      <button
        className={styles.card}
        aria-label={`Preview ${name}: ${description}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={name}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        <div className={styles.caption}>
          {name}
          <button
            className={shared.iconButton}
            aria-label="Close preview"
            onClick={() => dialog.current.close()}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
        <ColorSketch
          className={styles.thumbnail}
          sketch={image}
          color={color}
          alt={`${name} — ${description}`}
          sizes="(max-width: 800px) 90vw, 720px"
        />
        {stack}
      </dialog>
    </>
  );
}
