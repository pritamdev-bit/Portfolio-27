"use client";

import { useEffect, useState } from "react";
import { quote as fallback } from "../data/portfolio";
import { fetchQuote } from "../data/quotes";
import styles from "./Quote.module.css";

export default function Quote() {
  const [quote, setQuote] = useState(fallback);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);

    fetchQuote(controller.signal)
      .then((next) => {
        if (next && !controller.signal.aborted) setQuote(next);
      })
      .catch(() => {
        // Keep the original quote on timeout, network failure, or invalid JSON.
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <figure className={styles.quote}>
      <blockquote>“{quote.text}”</blockquote>
      <figcaption>– {quote.author}</figcaption>
    </figure>
  );
}
