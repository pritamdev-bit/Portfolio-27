import { experience } from "../data/portfolio";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(({ company, description }) => (
        <div key={company} className={styles.job}>
          {company}
          <small>{description}</small>
        </div>
      ))}
    </section>
  );
}
