import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth();

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // TEMP cart for guests (before login)
  const TEMP_CART_KEY = "cart_guest";
  const TEMP_WISH_KEY = "wish_guest";

  // Load cart when app starts or user changes
  useEffect(() => {
    if (user) {
      // If user just logged in → move guest cart to user cart
      const guestCart = JSON.parse(localStorage.getItem(TEMP_CART_KEY)) || [];
      const guestWish = JSON.parse(localStorage.getItem(TEMP_WISH_KEY)) || [];

      const savedCart =
        JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];

      const savedWish =
        JSON.parse(localStorage.getItem(`wish_${user.email}`)) || [];

      // Merge guest cart + saved cart
      const mergedCart = [...savedCart];

      guestCart.forEach((g) => {
        const f = mergedCart.find((x) => x.id === g.id);
        f ? (f.qty += g.qty) : mergedCart.push(g);
      });

      setCart(mergedCart);
      setWishlist(savedWish.length ? savedWish : guestWish);

      // Clear guest storage
      localStorage.removeItem(TEMP_CART_KEY);
      localStorage.removeItem(TEMP_WISH_KEY);
    } else {
      // Load from guest localStorage
      setCart(JSON.parse(localStorage.getItem(TEMP_CART_KEY)) || []);
      setWishlist(JSON.parse(localStorage.getItem(TEMP_WISH_KEY)) || []);
    }
  }, [user]);

  // Save cart automatically
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
    } else {
      localStorage.setItem(TEMP_CART_KEY, JSON.stringify(cart));
    }
  }, [cart, user]);

  // Save wishlist automatically
  useEffect(() => {
    if (user) {
      localStorage.setItem(`wish_${user.email}`, JSON.stringify(wishlist));
    } else {
      localStorage.setItem(TEMP_WISH_KEY, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  // CART FUNCTIONS
  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found)
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + qty } : p
        );
      return [...prev, { ...product, qty }];
    });
  }

  function updateQty(id, qty) {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  // WISHLIST
  function toggleWishlist(product) {
    setWishlist((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  }

  function clearCart() {
    setCart([]);
  }

  function clearWishlist() {
    setWishlist([]);
  }

  const subtotal = cart.reduce((s, p) => s + p.price * p.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        updateQty,
        removeFromCart,
        toggleWishlist,
        clearCart,
        clearWishlist,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}