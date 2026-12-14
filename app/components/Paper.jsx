import styles from "./Paper.module.css";
import SelectionMarker from "./SelectionMarker";

export default function Paper({ children }) {
  return (
    <div id="home" className={styles.desk}>
      <div className={styles.sheet}>
        <div className={styles.shadow} aria-hidden="true" />
        <div className={styles.paper} aria-hidden="true" />
        <div className={styles.pin} aria-hidden="true" />
        <a className={styles.skip} href="#content">
          Skip to main content
        </a>
        {children}
        <SelectionMarker />
      </div>
    </div>
  );
}
