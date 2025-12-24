import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import "./Header.css";

export default function Header() {
  const { cart, wishlist } = useCart();
  const { user, logout } = useAuth();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function onSearch(e) {
    e.preventDefault();
    const q = search.trim();
    if (!q) return navigate('/products');
    navigate(`/products?q=${encodeURIComponent(q)}`);
    setSearch("");
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="left">
          <Link to="/" className="brand">
            <span className="logo-box">E</span> ElectroShop
          </Link>

          <nav className="main-nav" aria-label="Primary">
            <Link to="/products">Products</Link>
          </nav>
        </div>

        <form className="search" onSubmit={onSearch}>
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn small">Search</button>
        </form>

        <div className="header-actions">

          {/* 🔥 Always open directly — NO LOGIN REQUIRED */}
          <Link to="/wishlist" className="icon-link">
            ♡ <span className="count">({wishlist.length})</span>
          </Link>

          <Link to="/cart" className="icon-link">
            🛒 <span className="count">({cart.length})</span>
          </Link>

          {user ? (
            <div className="profile">
              <button className="profile-btn">{user.name}</button>
              <div className="profile-menu">
                <button onClick={() => navigate('/cart')} className="link-btn">My Cart</button>
                <button onClick={() => navigate('/wishlist')} className="link-btn">Wishlist</button>
                <button onClick={logout} className="link-btn">Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  );
}
