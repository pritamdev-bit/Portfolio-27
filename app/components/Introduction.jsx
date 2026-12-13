import ColorSketch from "./ColorSketch";
import portraitColor from "../sketches/portrait-color.webp";
import { profile } from "../data/portfolio";
import Contacts from "./Contacts";
import styles from "./Introduction.module.css";

export default function Introduction() {
  return (
    <section className={styles.intro}>
      <div>
        <h1>{profile.name}</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.bio}>{profile.bio}</p>
        <Contacts />
      </div>
      <ColorSketch
        className={styles.portrait}
        sketch={profile.portrait}
        color={portraitColor}
        alt={`Portrait of ${profile.name}`}
        eager
        sizes="(max-width: 660px) 42vw, 276px"
      />
    </section>
  );
}
