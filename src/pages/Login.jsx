import { useState } from "react";
import { Zap, Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login({ onLogin, onGoSignup, loading, error, clearError }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) clearError();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onLogin(form);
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
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Log in to manage your tasks</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="login-email">Email Address</label>
            <div className="auth-input-wrap">
              <Mail size={15} className="auth-input-icon" />
              <input
                id="login-email"
                name="email"
                type="email"
                className="auth-input"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={15} className="auth-input-icon" />
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="auth-input auth-input--password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-btn-primary" disabled={loading}>
            {loading ? <span className="auth-spinner" /> : "Log in"}
          </button>
        </form>
      </div>

      <p className="auth-switch">
        Don't have an account?{" "}
        <button className="auth-link" onClick={onGoSignup}>Sign up</button>
      </p>
    </div>
  );
}
