import ProjectArtwork from "./ProjectArtwork";
import { projects } from "../data/projects";
import TechStack from "./TechStack";
import styles from "./Projects.module.css";

function ProjectCard({ project }) {
  const { name, description, image, color, technologies } = project;

  return (
    <article>
      <a
        className={styles.card}
        href={project.href}
        aria-label={`${name} — ${description} (opens in a new tab)`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className={styles.hoverFrame}
          aria-hidden="true"
          viewBox="0 0 266 300"
          preserveAspectRatio="none"
        >
          <path
            pathLength="1"
            d="M 13 4.8
              C 38 3.1 62 5.6 91 4.4 S 137 3 168 4.6
              Q 195 5.2 213 4 L 254 3.3 Q 262 3 261.6 12
              C 260.8 46 263.6 70 262 104 Q 260.5 125 262.1 154
              C 263.4 193 260.2 218 261.7 255 L 262.3 288
              Q 262.6 296.5 253 296 Q 228 294.9 193 296.4
              C 160 297.6 140 294.7 114 295.1 S 64 297.1 44 295.8
              L 11 295.4 Q 3 295.8 3.7 287
              C 5.3 259 2.7 236 4 204 Q 5.5 182 4.1 152
              C 2.7 123 5.8 91 4.3 66 L 3.6 38 Q 3.4 22 4.4 12
              Q 4.6 5.2 13 4.8 Z"
          />
        </svg>
        <ProjectArtwork
          sketch={image}
          color={color}
          alt={project.alt}
          sizes="(max-width: 520px) 85vw, 290px"
        />
        <h3 className={styles.title} translate="no">
          {name}
        </h3>
        <span>{description}</span>
        <TechStack technologies={technologies} compact />
      </a>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
