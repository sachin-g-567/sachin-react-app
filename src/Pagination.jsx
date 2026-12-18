import { useState } from "react";

const ITEMS = Array.from({ length: 23 }, (_, i) => `Task #${i + 1}`);
const PAGE_SIZE = 5;

function PaginatedList() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(ITEMS.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const currentItems = ITEMS.slice(start, start + PAGE_SIZE);

  return (
    <div>
      <ul>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default PaginatedList;