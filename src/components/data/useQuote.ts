import { useState, useCallback } from "react";
import { MOTIVATIONAL_QUOTES } from "./constants";

function getRandomQuote() {
  return MOTIVATIONAL_QUOTES[
    Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)
  ];
}

export function useQuote() {
  const [quote, setQuote] = useState(getRandomQuote);

  const newQuote = useCallback(() => {
    let next = getRandomQuote();
    while (next.text === quote.text && MOTIVATIONAL_QUOTES.length > 1) {
      next = getRandomQuote();
    }
    setQuote(next);
  }, [quote]);

  return { quote, newQuote };
}