import { useId } from "react";
import ColorSketch from "./ColorSketch";
import styles from "./Projects.module.css";

// Use the same pen stroke for the clipping edge and the visible outline.
const edge = `M9 3
  C38 1.4 72 4.3 111 2.5 S174 3.7 210 2.9 Q249 1.7 290 3.3
  Q298 3.3 297.3 11 C296 37 298.8 65 297.2 90
  S298.5 151 297.4 177 L296.8 215 Q297 222.6 290 222
  C250 220.8 219 223.5 183 222 Q152 220.7 113 222.3
  C85 223.3 42 220.4 10 222 Q2.1 222.6 2.8 215
  C4 183 1.4 164 2.6 131 S2 81 2.8 55 Q3.7 33 2.7 10
  Q2.4 3.4 9 3 Z`;

export default function ProjectArtwork({ sketch, color, alt, sizes }) {
  const clip = useId();

  return (
    <span
      className={styles.thumbnail}
      style={{
        "--art-ratio": `${sketch.width} / ${sketch.height}`,
        "--art-clip": `url(#${clip})`,
      }}
    >
      <ColorSketch
        className={styles.drawing}
        sketch={sketch}
        color={color}
        alt={alt}
        sizes={sizes}
      />
      <svg className={styles.imageFrame} viewBox="0 0 300 225" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id={clip} clipPathUnits="objectBoundingBox">
            <path d={edge} transform={`scale(${1 / 300} ${1 / 225})`} />
          </clipPath>
        </defs>
        <path d={edge} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
