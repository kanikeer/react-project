import { Link } from "react-router-dom";
import "./Categories.css";
export default function Categories({ list = [] }) {
  const unique = [...new Set(list.map(p => p.category))].slice(0,8);
  return (
    <section className="categories">
      <h3>Shop by category</h3>
      <div className="cats">
        {unique.map(c => (
          <Link key={c} to={`/products?cat=${encodeURIComponent(c)}`} className="cat">
            {c}
          </Link>
        ))}
      </div>
    </section>
  );
}
