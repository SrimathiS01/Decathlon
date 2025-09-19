import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/AuthForm.css";
import API from "../services/api";

function AdminLoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await API.post("/auth/admin/login", {
        email: form.email,
        password: form.password,
      });

      if (response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        localStorage.setItem("isAdmin", "true");
        navigate("/admin/dashboard");
      }
    } catch (err) {
      console.error("Admin login error:", err);
      console.error("Error response:", err.response);
      setError(err.response?.data?.message || "Admin login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg">
      <div className="signup-box">
        <form className="signup-form" onSubmit={handleLogin}>
          <h2>Admin Login</h2>
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Admin Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          {error && <p style={{ color: "red" }}>{error}</p>}
          <p>
            Not an admin? <Link to="/login">Go to User Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AdminLoginPage;
