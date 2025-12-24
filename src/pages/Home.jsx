import Banner from "../components/Banner";
import FeaturedItems from "../components/FeaturedItems";
import Categories from "../components/Categories";
import ProductList from "../components/ProductList";
import { PRODUCTS } from "../data/Products";

export default function Home() {
  return (
    <div className="page">
      <Banner
        title="ElectroShop — Trendy gadgets, honest prices"
        subtitle="Top picks, newest arrivals and great deals — all in one place."
        ctaText="Shop deals"
        ctaLink="/products"
      />

      <FeaturedItems items={PRODUCTS} />

      <Categories list={PRODUCTS} />

      <section>
        <h3>Popular products</h3>
        <ProductList products={PRODUCTS.slice(0,12)} />
      </section>
    </div>
  );
}
