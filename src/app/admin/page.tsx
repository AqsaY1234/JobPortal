"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Users, Briefcase, BarChart3, Trash2, Check, X, TrendingUp } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { jobs, companies, mockApplications } from "@/lib/data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import toast from "react-hot-toast";

const chartData = [
  { month: "Jul", jobs: 24, apps: 180 }, { month: "Aug", jobs: 31, apps: 220 },
  { month: "Sep", jobs: 28, apps: 195 }, { month: "Oct", jobs: 42, apps: 310 },
  { month: "Nov", jobs: 38, apps: 290 }, { month: "Dec", jobs: 45, apps: 380 },
];

export default function AdminPage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuthStore();
  const [activeTab, setActiveTab] = useState<"overview" | "jobs" | "users">("overview");

  if (!isLoggedIn || user?.role !== "admin") {
    return (
      <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem", textAlign: "center", padding: "2rem" }}>
        <Shield size={48} color="#f43f5e" style={{ opacity: 0.5 }} />
        <h2 style={{ fontWeight: 700 }}>Admin Access Required</h2>
        <p style={{ color: "var(--muted)" }}>Login with admin@talentbridge.com</p>
        <button className="btn-primary" onClick={() => router.push("/auth/login")}>Login as Admin</button>
      </div>
    );
  }

  const tabs = [{ id: "overview", label: "Overview", icon: BarChart3 }, { id: "jobs", label: "All Jobs", icon: Briefcase }, { id: "users", label: "Users", icon: Users }];

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Admin Panel</h1>
              <span className="badge-amber">👑 Admin</span>
            </div>
            <p style={{ color: "var(--muted)" }}>TalentBridge Platform Management</p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "0.25rem", marginBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id as typeof activeTab)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "transparent", border: "none", cursor: "pointer", fontWeight: activeTab === t.id ? 600 : 400, color: activeTab === t.id ? "#fbbf24" : "var(--muted)", borderBottom: `2px solid ${activeTab === t.id ? "#f59e0b" : "transparent"}`, marginBottom: "-1px", fontSize: "0.875rem", transition: "all 0.2s" }}>
              <t.icon size={15} />{t.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { label: "Total Jobs", value: jobs.length, color: "#f59e0b", icon: Briefcase },
                { label: "Companies", value: companies.length, color: "#06b6d4", icon: Users },
                { label: "Applications", value: mockApplications.length, color: "#10b981", icon: TrendingUp },
                { label: "Active Users", value: "1,248", color: "#a78bfa", icon: Users },
              ].map(s => (
                <div key={s.label} className="card" style={{ padding: "1.25rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.625rem" }}>
                    <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{s.label}</p>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <s.icon size={15} color={s.color} />
                    </div>
                  </div>
                  <p style={{ fontSize: "1.75rem", fontWeight: 700, color: s.color }}>{s.value}</p>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: "1.5rem" }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.25rem" }}>Platform Activity (Last 6 Months)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip contentStyle={{ background: "#111827", border: "1px solid #1f2937", borderRadius: 10, color: "#f9fafb" }} />
                  <Bar dataKey="jobs" fill="#f59e0b" radius={[4,4,0,0]} name="Jobs Posted" />
                  <Bar dataKey="apps" fill="#06b6d4" radius={[4,4,0,0]} name="Applications" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "jobs" && (
          <div className="card" style={{ overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "#0d1117" }}>
                  {["Job Title", "Company", "Type", "Applicants", "Status", "Actions"].map(h => (
                    <th key={h} style={{ padding: "0.875rem 1rem", textAlign: "left", fontSize: "0.75rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job.id} style={{ borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = "#ffffff03"}
                    onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = "transparent"}
                  >
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                        <span style={{ fontSize: "1.25rem" }}>{job.companyLogo}</span>
                        <span style={{ fontWeight: 500, fontSize: "0.875rem" }}>{job.title}</span>
                      </div>
                    </td>
                    <td style={{ padding: "0.875rem 1rem", color: "#fbbf24", fontSize: "0.875rem" }}>{job.company}</td>
                    <td style={{ padding: "0.875rem 1rem" }}><span className="tag">{job.type}</span></td>
                    <td style={{ padding: "0.875rem 1rem", fontSize: "0.875rem" }}>{job.applicants}</td>
                    <td style={{ padding: "0.875rem 1rem" }}><span className={job.status === "active" ? "badge-success" : "badge-error"}>{job.status}</span></td>
                    <td style={{ padding: "0.875rem 1rem" }}>
                      <div style={{ display: "flex", gap: "0.375rem" }}>
                        <button className="btn-ghost" onClick={() => toast.success("Approved!")}><Check size={14} color="#10b981" /></button>
                        <button className="btn-ghost" onClick={() => toast.success("Job removed")}><Trash2 size={14} color="#f43f5e" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "users" && (
          <div className="card" style={{ padding: "1.5rem" }}>
            <p style={{ color: "var(--muted)", marginBottom: "1.25rem" }}>Registered users on the platform</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { name: "Aqsa Tabassum", email: "aqsa@email.com", role: "seeker", joined: "2024-11-01" },
                { name: "Tech Corp HR", email: "hr@techcorp.com", role: "employer", joined: "2024-10-15" },
                { name: "Ali Khan", email: "ali@email.com", role: "seeker", joined: "2024-11-10" },
                { name: "StartupLab Team", email: "team@startuplab.io", role: "employer", joined: "2024-09-20" },
              ].map((u, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.875rem", background: "var(--bg)", borderRadius: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: u.role === "employer" ? "#f59e0b20" : "#06b6d420", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.875rem", color: u.role === "employer" ? "#fbbf24" : "#06b6d4" }}>
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 500, fontSize: "0.875rem" }}>{u.name}</p>
                      <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{u.email} · Joined {u.joined}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span className={u.role === "employer" ? "badge-amber" : "badge-blue"}>{u.role}</span>
                    <button className="btn-ghost" onClick={() => toast.success("User removed")}><X size={14} color="#f43f5e" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
