import { contacts } from "../data/portfolio";
import styles from "./Contacts.module.css";
import shared from "./Sketch.module.css";

export default function Contacts({ compact = false }) {
  const frame = compact ? shared.control : undefined;
  return (
    <div className={compact ? styles.compact : styles.social}>
      {contacts.map(({ label, icon: Icon, color, href }) => {
        const icon = <Icon aria-hidden="true" style={{ "--accent": color }} />;
        if (!href) {
          const unavailable = `${label} unavailable`;
          return (
            <span
              className={frame}
              key={label}
              role="img"
              aria-label={unavailable}
              title={unavailable}
            >
              {icon}
            </span>
          );
        }

        return (
          <a key={label} className={frame} href={href} aria-label={label}>
            {icon}
          </a>
        );
      })}
    </div>
  );
}
