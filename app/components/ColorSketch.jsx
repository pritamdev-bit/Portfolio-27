import Image from "next/image";
import styles from "./ColorSketch.module.css";

export default function ColorSketch({ sketch, color, alt, sizes, className, eager }) {
  return (
    <span className={`${styles.art} ${className}`}>
      <Image
        className={styles.ink}
        src={sketch}
        alt={alt}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
      <Image className={styles.color} src={color} alt="" sizes={sizes} />
    </span>
  );
}
