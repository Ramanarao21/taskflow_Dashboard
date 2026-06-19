import { Zap, Plus, LogOut, LayoutDashboard } from "lucide-react";

export default function Header({ onNewTask, user, onLogout }) {
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <header className="header">
      <div className="header-inner">

        {/* Logo */}
        <div className="header-logo">
          <div className="logo-icon">
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <span className="logo-text">TaskFlow</span>
        </div>

        {/* Single nav tab */}
        <nav className="header-nav">
          <a href="#" className="nav-tab active">
            <LayoutDashboard size={15} />
            Dashboard
          </a>
        </nav>

        {/* Right side */}
        <div className="header-right">
          <button className="btn-primary" onClick={onNewTask}>
            <Plus size={15} />
            New Task
          </button>

          <div className="header-user">
            <div className="user-avatar" title={user?.name}>{initials}</div>
            <span className="user-name">{user?.name?.split(" ")[0] ?? "User"}</span>
            <button className="header-logout-btn" onClick={onLogout} title="Log out" aria-label="Log out">
              <LogOut size={14} />
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}
