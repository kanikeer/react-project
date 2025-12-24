import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const { login, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  if (user) return null;

  function handleSubmit(e) {
    e.preventDefault();

    if (!email) return alert("Please enter an email");

    login({ email });

    // Get redirect=cart or redirect=wishlist etc.
    const redirectTo = new URLSearchParams(location.search).get("redirect");

    // If redirect exists → go there, else go home
    navigate(redirectTo ? `/${redirectTo}` : "/");
  }

  return (
    <div className="signin-page">
      <h2>Sign in</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: 360 }}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" type="submit">
          Sign in
        </button>
      </form>

      <p className="muted" style={{ marginTop: 10 }}>
        Demo login — enter any email to sign in.
      </p>
    </div>
  );
}