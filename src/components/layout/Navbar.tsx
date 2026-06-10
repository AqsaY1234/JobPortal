"use client";
import Link from "next/link";
import { Briefcase, User, LogOut, LayoutDashboard, Bell, Menu, X } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { useState } from "react";
import toast from "react-hot-toast";

export function Navbar() {
  const { isLoggedIn, user, logout } = useAuthStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  const dashboardLink = user?.role === "employer" ? "/dashboard/employer" : user?.role === "admin" ? "/admin" : "/dashboard/seeker";

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, borderBottom: "1px solid var(--border)", background: "rgba(8,12,24,0.95)", backdropFilter: "blur(16px)", height: 64 }}>
      <div className="page-container" style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#f59e0b,#f97316)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Briefcase size={16} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--text)" }}>TalentBridge</span>
        </Link>

        <div style={{ display: "flex", gap: "0.25rem", flex: 1 }}>
          {[{ label: "Find Jobs", href: "/" }, { label: "Companies", href: "/companies" }, { label: "For Employers", href: "/auth/signup?role=employer" }].map(l => (
            <Link key={l.label} href={l.href} style={{ padding: "0.375rem 0.875rem", borderRadius: 8, color: "var(--muted)", fontSize: "0.875rem", fontWeight: 500, textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--text)"}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "var(--muted)"}
            >{l.label}</Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {isLoggedIn ? (
            <>
              <Link href={dashboardLink}><button className="btn-ghost"><LayoutDashboard size={16} />Dashboard</button></Link>
              <button className="btn-ghost"><Bell size={16} /></button>
              <div style={{ position: "relative" }}>
                <button onClick={() => setUserMenu(!userMenu)} style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#f59e0b,#f97316)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 700, color: "white" }}>
                  {user?.name?.charAt(0)}
                </button>
                {userMenu && (
                  <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "0.5rem", minWidth: 180, zIndex: 100, boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
                    <div style={{ padding: "0.625rem 0.875rem", borderBottom: "1px solid var(--border)", marginBottom: "0.375rem" }}>
                      <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{user?.name}</p>
                      <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{user?.role}</p>
                    </div>
                    <Link href={dashboardLink} style={{ textDecoration: "none" }} onClick={() => setUserMenu(false)}>
                      <div className="sidebar-link" style={{ borderRadius: 10, fontSize: "0.825rem" }}><LayoutDashboard size={14} />Dashboard</div>
                    </Link>
                    <Link href="/profile" style={{ textDecoration: "none" }} onClick={() => setUserMenu(false)}>
                      <div className="sidebar-link" style={{ borderRadius: 10, fontSize: "0.825rem" }}><User size={14} />Profile</div>
                    </Link>
                    <button onClick={() => { logout(); setUserMenu(false); toast.success("Signed out"); }} className="sidebar-link" style={{ color: "#f43f5e", borderRadius: 10, fontSize: "0.825rem" }}>
                      <LogOut size={14} />Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/auth/login"><button className="btn-ghost">Sign In</button></Link>
              <Link href="/auth/signup"><button className="btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>Post a Job</button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
