import { useState, useEffect } from "react";
import { loginApi, signupApi } from "../services/authService";

const TOKEN_KEY = "taskflow_token";
const USER_KEY  = "taskflow_user";

export function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user,  setUser]  = useState(() => {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  async function login(credentials) {
    setLoading(true);
    setError("");
    const result = await loginApi(credentials);
    setLoading(false);
    if (!result.ok) { setError(result.error); return false; }
    setToken(result.token);
    setUser(result.user);
    return true;
  }

  async function signup(credentials) {
    setLoading(true);
    setError("");
    const result = await signupApi(credentials);
    setLoading(false);
    if (!result.ok) { setError(result.error); return false; }
    setToken(result.token);
    setUser(result.user);
    return true;
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return { token, user, loading, error, setError, login, signup, logout };
}
