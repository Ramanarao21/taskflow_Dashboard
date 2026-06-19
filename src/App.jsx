import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useAuth } from "./hooks/useAuth";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("login"); 
  const { token, user, loading, error, setError, login, signup, logout } = useAuth();

  async function handleLogin(credentials) {
    const ok = await login(credentials);
    if (ok) toast.success("Welcome back!");
  }

  async function handleSignup(credentials) {
    const ok = await signup(credentials);
    if (ok) toast.success("Account created! Welcome to TaskFlow.");
  }
  if (token && user) {
    return (
      <>
        <Dashboard token={token} user={user} onLogout={logout} />
        <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover theme="light" />
      </>
    );
  }

  return (
    <>
      {page === "login" ? (
        <Login
          onLogin={handleLogin}
          onGoSignup={() => { setPage("signup"); setError(""); }}
          loading={loading}
          error={error}
          clearError={() => setError("")}
        />
      ) : (
        <Signup
          onSignup={handleSignup}
          onGoLogin={() => { setPage("login"); setError(""); }}
          loading={loading}
          error={error}
          clearError={() => setError("")}
        />
      )}
      <ToastContainer position="bottom-right" autoClose={3000} hideProgressOnBar={false} newestOnTop closeOnClick pauseOnHover theme="light" />
    </>
  );
}
