import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "▦" },
  { to: "/workspaces", label: "Workspaces", icon: "▣" },
  { to: "/assistant", label: "AI Assistant", icon: "✦" },
  { to: "/profile", label: "Profile", icon: "◉" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="app-shell">
      <button className="mobile-toggle" onClick={() => setOpen(!open)}>☰</button>
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">CollabNest <span>AI</span></div>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
              <span className="icon">{l.icon}</span>{l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
            <div>
              <div className="name">{user?.name}</div>
              <div className="email">{user?.email}</div>
            </div>
          </div>
          <button className="btn btn-ghost" onClick={() => { logout(); navigate("/"); }}>Log out</button>
        </div>
      </aside>
      <main className="main-content"><Outlet /></main>
    </div>
  );
}
