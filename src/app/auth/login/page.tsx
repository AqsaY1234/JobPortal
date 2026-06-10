"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Briefcase } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import toast from "react-hot-toast";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const isEmployer = form.email.includes("employer") || form.email.includes("company");
    const isAdmin = form.email.includes("admin");
    const role = isAdmin ? "admin" : isEmployer ? "employer" : "seeker";
    login({ id: "user-1", name: form.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()), email: form.email, role, joinedAt: "2024-01-15" });
    toast.success(`Welcome back! Logged in as ${role}`);
    setLoading(false);
    router.push(role === "employer" ? "/dashboard/employer" : role === "admin" ? "/admin" : "/dashboard/seeker");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#f59e0b,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
            <Briefcase size={22} color="white" />
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "0.375rem" }}>Welcome back</h1>
          <p style={{ color: "var(--muted)" }}>Sign in to your TalentBridge account</p>
        </div>
        <div style={{ background: "#f59e0b10", border: "1px solid #f59e0b30", borderRadius: 12, padding: "0.875rem 1rem", marginBottom: "1.5rem", fontSize: "0.8rem" }}>
          <p style={{ color: "#fbbf24", fontWeight: 600, marginBottom: "0.375rem" }}>🎯 Demo Accounts</p>
          <p style={{ color: "var(--muted)" }}>Seeker: any@email.com</p>
          <p style={{ color: "var(--muted)" }}>Employer: employer@company.com</p>
          <p style={{ color: "var(--muted)" }}>Admin: admin@talentbridge.com</p>
        </div>
        <form onSubmit={handleSubmit} className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label>Email</label>
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" style={{ paddingLeft: "2.75rem" }} />
            </div>
          </div>
          <div>
            <label>Password</label>
            <div style={{ position: "relative" }}>
              <Lock size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input type={showPass ? "text" : "password"} required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" style={{ paddingLeft: "2.75rem", paddingRight: "3rem" }} />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer" }}>
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>
          <button className="btn-primary" type="submit" disabled={loading} style={{ justifyContent: "center", padding: "0.875rem" }}>
            {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Signing in...</> : "Sign In"}
          </button>
          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "var(--muted)" }}>
            No account? <Link href="/auth/signup" style={{ color: "#fbbf24", textDecoration: "none", fontWeight: 500 }}>Sign up free</Link>
          </p>
        </form>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
