import ProductCard from "./ProductCard";
import "./FeaturedItems.css";
export default function FeaturedItems({ items = [] }) {
  return (
    <section className="featured">
      <h3>Featured items</h3>
      <div className="featured-grid">
        {items.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
