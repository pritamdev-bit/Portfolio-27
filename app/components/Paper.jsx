import styles from "./Paper.module.css";

export default function Paper({ children }) {
  return (
    <div id="home" className={styles.desk}>
      <div className={styles.sheet}>
        <div className={styles.paper} aria-hidden="true" />
        <a className={styles.skip} href="#content">
          Skip to main content
        </a>
        {children}
      </div>
    </div>
  );
}
