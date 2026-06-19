import { useState } from "react";
import { Zap, User, Mail, Lock } from "lucide-react";

export default function Signup({ onSignup, onGoLogin, loading, error, clearError }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) clearError();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onSignup(form);
  }

  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="auth-logo-icon">
          <Zap size={22} color="#fff" fill="#fff" />
        </div>
        <span className="auth-logo-text">TaskFlow</span>
      </div>

      <div className="auth-card">
        <div className="auth-card-header">
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">Start your productivity journey with TaskFlow</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="signup-name">Full Name</label>
            <div className="auth-input-wrap">
              <User size={15} className="auth-input-icon" />
              <input
                id="signup-name"
                name="name"
                type="text"
                className="auth-input"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="signup-email">Email</label>
            <div className="auth-input-wrap">
              <Mail size={15} className="auth-input-icon" />
              <input
                id="signup-email"
                name="email"
                type="email"
                className="auth-input"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="signup-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={15} className="auth-input-icon" />
              <input
                id="signup-password"
                name="password"
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-btn-primary" disabled={loading}>
            {loading ? <span className="auth-spinner" /> : "Create Account"}
          </button>
        </form>
      </div>

      <p className="auth-switch">
        Already have an account?{" "}
        <button className="auth-link" onClick={onGoLogin}>Log in</button>
      </p>
    </div>
  );
}
