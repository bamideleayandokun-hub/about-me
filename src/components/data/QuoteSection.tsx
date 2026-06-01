import { useQuote } from "./useQuote";

export default function QuoteSection() {
  const { quote, newQuote } = useQuote();

  return (
    <section className="quote-section">
      <div className="quote-icon">✨</div>
      <blockquote className="quote-text">"{quote.text}"</blockquote>
      <cite className="quote-author">— {quote.author}</cite>
      <button className="btn btn-quote" onClick={newQuote}>
        <span className="btn-icon">🔄</span> New Quote
      </button>
    </section>
  );
}