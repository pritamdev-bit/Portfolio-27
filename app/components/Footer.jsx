import { profile } from "../data/portfolio";
import Contacts from "./Contacts";
import Navigation from "./Navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className={styles.links}>
        <div>
          Navigate
          <Navigation label="Footer" />
        </div>
        <div>
          Connect
          <Contacts compact />
        </div>
      </div>
      <div className={styles.bottom}>
        <span>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
