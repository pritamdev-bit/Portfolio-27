// Short quotes about learning, creativity, and work from DummyJSON.
const quoteIds = [
  22, 39, 191, 311, 324, 377, 410, 453, 648, 663, 774, 824, 884,
  956, 1003, 1015, 1055, 1067, 1139, 1171, 1238, 1251, 1387, 1432, 1447,
];
const storageKey = "portfolio:lastQuoteId";

export async function fetchQuote(signal) {
  let previousId;
  try {
    previousId = Number(sessionStorage.getItem(storageKey));
  } catch {
    // Storage can be disabled in private browsing.
  }

  const choices = quoteIds.filter((id) => id !== previousId);
  const id = choices[Math.floor(Math.random() * choices.length)];
  const response = await fetch(`https://dummyjson.com/quotes/${id}`, {
    cache: "no-store",
    referrerPolicy: "no-referrer",
    signal,
  });
  if (!response.ok) return;

  const { quote, author } = await response.json();
  if (typeof quote !== "string" || typeof author !== "string") return;
  if (!quote.trim() || !author.trim() || signal.aborted) return;

  try {
    sessionStorage.setItem(storageKey, String(id));
  } catch {
    // The quote can still be displayed without remembering it.
  }
  return { text: quote.trim(), author: author.trim() };
}
