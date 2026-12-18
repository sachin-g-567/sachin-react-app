import { useEffect, useState } from "react";

function SkillSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setResults(data.products || []);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="card-body">
      <input
        className="text-input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='Search products (e.g. "phone", "laptop")...'
      />

      {loading && <p className="status-text">Searching...</p>}

      {!loading && query.trim() && results.length === 0 && (
        <p className="empty-state">No results found for "{query}".</p>
      )}

      <ul className="item-list scroll-list">
        {results.map((item) => (
          <li key={item.id} className="item-row">
            <span>{item.title}</span>
            <span className="price-pill">${item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillSearch;
