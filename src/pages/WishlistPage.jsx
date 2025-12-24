import { useCart } from "../contexts/CartContext";

export default function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useCart();

  if (!wishlist.length) return <div className="page"><h2>Your wishlist is empty</h2></div>;

  return (
    <div className="page">
      <h2>Your Wishlist</h2>
      <div className="product-grid">
        {wishlist.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.title} />
            <div className="card-body">
              <h3>{item.title}</h3>
              <p className="price">₹{item.price.toLocaleString()}</p>
              <div className="card-actions">
                <button onClick={() => addToCart(item)} className="btn">Add to Cart</button>
                <button onClick={() => toggleWishlist(item)} className="link-btn">Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
