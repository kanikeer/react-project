import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import "./CartPage.css";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!cart.length)
    return (
      <div className="page">
        <h2>Your cart is empty</h2>
        <button className="btn" onClick={() => navigate("/products")}>
          Browse products
        </button>
      </div>
    );

  return (
    <div className="cart-page">
      <div className="cart-list">
        <h2>Your Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div>
              <h4>{item.title}</h4>
              <p>
                ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
              </p>

              <div style={{ marginTop: 8 }}>
                <button
                  disabled={item.qty === 1}
                  className={item.qty === 1 ? "disabled-btn" : ""}
                  onClick={() => updateQty(item.id, item.qty - 1)}
                >
                  -
                </button>

                <span style={{ margin: "0 8px" }}>{item.qty}</span>

                <button onClick={() => updateQty(item.id, item.qty + 1)}>
                  +
                </button>

                <button
                  className="link-btn"
                  onClick={() => removeFromCart(item.id)}
                  style={{ marginLeft: 8 }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h1>Order Summary</h1>

        <p className="total">
          Subtotal: <strong>₹{subtotal}</strong>
        </p>

        <div className="cart-actions">
          {/* PLACE ORDER BUTTON */}
          <button
            className="cart-btn"
            onClick={() => {
              if (!user) {
                return navigate("/login?redirect=cart");
              }

              alert("Your order is placed!");
              clearCart();
              navigate("/");
            }}
          >
            Place Order
          </button>

          <button className="cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}