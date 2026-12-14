import { experience } from "../data/portfolio";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map(({ role, company, timeline, location, description, site }) => (
        <div key={company} className={styles.job}>
          <div className={styles.heading}>
            <h3>{role}</h3>
            <small>{timeline}</small>
          </div>
          <div className={styles.company}>{company}</div>
          <small>{location}</small>
          <p>
            {description}{" "}
            <a href={`https://${site}/`} target="_blank" rel="noopener noreferrer">{site}</a>.
          </p>
        </div>
      ))}
    </section>
  );
}
