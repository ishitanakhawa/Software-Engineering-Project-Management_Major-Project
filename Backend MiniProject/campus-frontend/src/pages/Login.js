import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import API from "../api/axios";
import "./Login.css";

function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  // already logged in? skip straight to dashboard
  if (localStorage.getItem("token")) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role",  res.data.role);
      localStorage.setItem("userId", res.data._id);
      localStorage.setItem("userName", res.data.name);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* left decorative panel */}
      <div className="login-left">
        <div className="login-brand">
          <div className="login-brand-icon">C</div>
          <span className="login-brand-name">CampusApp</span>
        </div>
        <p className="login-tagline">
          Manage your campus smarter, not harder.
        </p>
        <p className="login-tagline-sub">
          Students, faculty, attendance, and notices — all in one place.
        </p>
        <div className="login-deco">
          <div className="deco-circle deco-circle-1" />
          <div className="deco-circle deco-circle-2" />
          <div className="deco-circle deco-circle-3" />
        </div>
      </div>

      {/* right form panel */}
      <div className="login-right">
        <div className="login-card">
          <h1 className="login-heading">Sign in</h1>
          <p className="login-subheading">Welcome back! Enter your credentials to continue.</p>

          {error && <p className="login-error">{error}</p>}

          <form onSubmit={handleLogin} className="login-form">
            <div className="login-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
