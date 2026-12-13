import { navigation } from "../data/portfolio";
import styles from "./Navigation.module.css";

export default function Navigation({ label }) {
  return (
    <nav className={styles.navigation} aria-label={label}>
      {navigation.map(({ href, label }) => (
        <a key={href} href={href}>
          {label}
        </a>
      ))}
    </nav>
  );
}
