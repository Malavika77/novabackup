import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userRole", data.user.role);
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("userEmail", data.user.email);
        localStorage.setItem("user", JSON.stringify(data.user));

        if (data.user.role === "ADMIN") navigate("/admin/dashboard");
        else if (data.user.role === "TEAM_LEAD") navigate("/teamlead/dashboard");
        else navigate("/teammember/dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-logo">NOVA</h1>
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">Enter your credentials to access your workspace</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="auth-label">Email Address</label>
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
            />
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label className="auth-label">Password</label>
              <span className="auth-link" style={{ fontSize: "12px", cursor: "pointer" }}>Forgot?</span>
            </div>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-auth-submit" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="auth-footer-text">
          Don't have an account?{" "}
          <Link to="/register" className="auth-link">
            Create one for free
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
