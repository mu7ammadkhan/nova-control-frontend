import React, { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Username aur password lazmi hain.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost/home-automation-backend/api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.message || "Login failed");

      localStorage.setItem("ha_token", data.token || "");
      alert("Login successful!");
    } catch (err) {
      setError(err.message || "Koi masla aa gaya.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-hero d-flex align-items-center position-relative">
      <div className="container">
        <div className="auth-card card border-0 rounded-4 overflow-hidden mx-auto">
          <div className="card-body p-4 p-md-5">
            <div className="text-center mb-3">
              {/* Logo */}
              <span className="brand-logo brand-logo-lg mb-2">
                <i className="fa-solid fa-house-signal"></i>
              </span>

              {/* Brand name under logo */}
              <div className="brand-name mt-1">Nova Control</div>

              {/* Tagline under brand (as requested earlier) */}
              <span className="tagline">Ghr boly Ji Huzoor</span>
            </div>

            {error && (
              <div className="alert alert-danger py-2 mb-3" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="username" className="form-label small text-secondary mb-1">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  className="form-control form-underline"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label small text-secondary mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="form-control form-underline"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {/* Remember + Forgot */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="remember" />
                  <label className="form-check-label" htmlFor="remember">
                    Remember me
                  </label>
                </div>
                <a href="#" className="small text-decoration-none">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="btn ha-btn w-100" disabled={loading}>
                {loading ? "Logging in…" : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
