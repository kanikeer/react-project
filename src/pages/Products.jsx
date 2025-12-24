import { useMemo, useState } from "react";
import { PRODUCTS } from "../data/Products";
import ProductList from "../components/ProductList";
import { useLocation } from "react-router-dom";
import "./Products.css";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Products() {
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 12;

  const q = useQuery();

  // ⭐ HEADER SEARCH SUPPORT
  const search = q.get("q") || "";

  // Category support (if needed)
  const cat = q.get("cat") || "";

  const filtered = useMemo(() => {
    let arr = PRODUCTS.slice();

    // ⭐ SEARCH FILTER WORKS (even without search bar on page)
    if (search) {
      arr = arr.filter(
        p =>
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          p.desc.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (cat) {
      arr = arr.filter(
        p => p.category.toLowerCase() === cat.toLowerCase()
      );
    }

    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);

    return arr;
  }, [search, cat, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / perPage)
  );
  const current = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  useMemo(() => setPage(1), [search, cat, sort]);

  return (
    <div className="page">
      {/* Only Sort (right side) */}
      <div className="filters">
        <div style={{ flex: 1 }}></div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="sort-select"
        >
          <option value="">Sort</option>
          <option value="price-asc">Price: low → high</option>
          <option value="price-desc">Price: high → low</option>
        </select>
      </div>

      <ProductList products={current} />

      <div className="pagination">
        <button
          className="link-btn"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Prev
        </button>

        <span>Page {page} / {totalPages}</span>

        <button
          className="link-btn"
          onClick={() =>
            setPage((p) =>
              Math.min(totalPages, p + 1)
            )
          }
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
