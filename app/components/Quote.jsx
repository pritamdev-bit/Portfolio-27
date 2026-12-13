import { quote } from "../data/portfolio";
import styles from "./Quote.module.css";

export default function Quote() {
  return (
    <figure className={styles.quote}>
      <blockquote>“{quote.text}”</blockquote>
      <figcaption>– {quote.author}</figcaption>
    </figure>
  );
}
