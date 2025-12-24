import "./Banner.css";
export default function Banner({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section className="banner">
      <div className="banner-inner">
        <div>
          <h2>{title}</h2>
          <p className="muted">{subtitle}</p>
          <a href={ctaLink || "/products"} className="btn large">{ctaText || "Shop deals"}</a>
        </div>
        <div className="banner-visual">
          <div className="banner-box">🔥</div>
        </div>
      </div>
    </section>
  );
}
