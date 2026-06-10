"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Briefcase } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import toast from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "seeker" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    login({ id: `user-${Date.now()}`, name: form.name, email: form.email, role: form.role as "seeker" | "employer", joinedAt: new Date().toISOString().split("T")[0] });
    toast.success(`Account created! Welcome to TalentBridge 🎉`);
    setLoading(false);
    router.push(form.role === "employer" ? "/dashboard/employer" : "/dashboard/seeker");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#f59e0b,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem" }}>
            <Briefcase size={22} color="white" />
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: "0.375rem" }}>Create Account</h1>
          <p style={{ color: "var(--muted)" }}>Join TalentBridge today — it&apos;s free</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Role selector */}
          <div>
            <label>I am a...</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginTop: "0.375rem" }}>
              {[{ value: "seeker", label: "Job Seeker", emoji: "👨‍💻" }, { value: "employer", label: "Employer", emoji: "🏢" }].map(r => (
                <button key={r.value} type="button" onClick={() => setForm({ ...form, role: r.value })} style={{ padding: "0.875rem", borderRadius: 12, border: `2px solid ${form.role === r.value ? "#f59e0b" : "var(--border)"}`, background: form.role === r.value ? "#f59e0b15" : "transparent", cursor: "pointer", color: form.role === r.value ? "#fbbf24" : "var(--muted)", fontWeight: form.role === r.value ? 600 : 400, fontSize: "0.875rem", transition: "all 0.2s" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>{r.emoji}</div>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label>Full Name</label>
            <div style={{ position: "relative" }}>
              <User size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Aqsa Tabassum" style={{ paddingLeft: "2.75rem" }} />
            </div>
          </div>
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
              <input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Min 8 characters" style={{ paddingLeft: "2.75rem" }} />
            </div>
          </div>

          <button className="btn-primary" type="submit" disabled={loading} style={{ justifyContent: "center", padding: "0.875rem" }}>
            {loading ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Creating...</> : `Create ${form.role === "employer" ? "Employer" : "Job Seeker"} Account`}
          </button>
          <p style={{ textAlign: "center", fontSize: "0.875rem", color: "var(--muted)" }}>
            Already have account? <Link href="/auth/login" style={{ color: "#fbbf24", textDecoration: "none", fontWeight: 500 }}>Sign in</Link>
          </p>
        </form>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}
