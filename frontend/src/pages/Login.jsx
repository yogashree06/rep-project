import React, { useState } from "react";
import "./Login.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Login failed");
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("auth_user", JSON.stringify(data.user));
      const params = new URLSearchParams(window.location.search);
      const next = params.get("next") || "/jobs";
      window.location.href = next;
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-left">
          <div className="brand">Job Hunt</div>
          <div className="welcome">Welcome back, please login to continue</div>
          <div className="socials">
            <button>Login with Facebook</button>
            <button>Login with Google</button>
          </div>
          <div className="divider">or</div>
          <form onSubmit={onSubmit} className="form-grid">
            <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <div className="row">
              <label><input type="checkbox" /> Remember me</label>
              <a href="#">Forgot password</a>
            </div>
            <div className="buttons">
              <button className="primary" type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
              <a className="ghost btn" href="/signup" role="button">Sign up</a>
            </div>
            {error && <div className="error">{error}</div>}
            <div className="hint">By signing in, you agree to our Terms & Privacy.</div>
          </form>
        </div>
        <div className="login-right">
          <div className="panel">
            <h3>How it works?</h3>
            <p>Create your fresher profile and set preferences for better matches.</p>
            <div className="play">▶</div>
          </div>
        </div>
      </div>
    </div>
  );
}


