import { contacts } from "../data/portfolio";
import PaperTooltip from "./PaperTooltip";
import EmailLink from "./EmailLink";
import styles from "./Contacts.module.css";
import shared from "./Sketch.module.css";

export default function Contacts({ compact = false }) {
  const frame = compact ? shared.control : undefined;
  return (
    <div className={compact ? styles.compact : styles.social}>
      {contacts.map(({ label, icon: Icon, color, href }) => {
        const icon = <Icon aria-hidden="true" style={{ "--accent": color }} />;
        if (href.startsWith("mailto:")) {
          return (
            <EmailLink key={label} href={href} className={frame} compact={compact}>
              {icon}
            </EmailLink>
          );
        }

        return (
          <a key={label} className={frame} href={href} aria-label={label}
            target="_blank" rel="noopener noreferrer">
            {compact ? icon : <PaperTooltip label={label}>{icon}</PaperTooltip>}
          </a>
        );
      })}
    </div>
  );
}
