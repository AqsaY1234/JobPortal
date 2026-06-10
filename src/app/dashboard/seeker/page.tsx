"use client";
import { useRouter } from "next/navigation";
import { Briefcase, BookmarkCheck, Clock, TrendingUp, Search, ChevronRight, Check, X, AlertCircle } from "lucide-react";
import { useAuthStore, useJobStore } from "@/lib/store";
import { jobs } from "@/lib/data";
import { JobCard } from "@/components/job/JobCard";
import Link from "next/link";

const statusColors: Record<string, string> = {
  Pending: "#6b7280", Reviewing: "#06b6d4", Shortlisted: "#f59e0b",
  Interview: "#a78bfa", Offered: "#10b981", Rejected: "#f43f5e",
};

export default function SeekerDashboard() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuthStore();
  const { savedJobs, getApplications } = useJobStore();
  const applications = getApplications().filter(a => a.seekerId === "s1" || true);
  const savedJobsList = jobs.filter(j => savedJobs.includes(j.id));

  if (!isLoggedIn) { router.push("/auth/login"); return null; }

  const stats = [
    { icon: Briefcase, label: "Applied Jobs", value: applications.length, color: "#f59e0b" },
    { icon: BookmarkCheck, label: "Saved Jobs", value: savedJobs.length, color: "#06b6d4" },
    { icon: TrendingUp, label: "Shortlisted", value: applications.filter(a => a.status === "Shortlisted").length, color: "#10b981" },
    { icon: Clock, label: "Pending", value: applications.filter(a => a.status === "Pending").length, color: "#a78bfa" },
  ];

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container">
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
            <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>Track your applications and find new opportunities</p>
          </div>
          <Link href="/"><button className="btn-primary"><Search size={15} />Browse Jobs</button></Link>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
          {stats.map(s => (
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          {/* Applications */}
          <div>
            <h2 style={{ fontWeight: 700, marginBottom: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              My Applications
              <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 400 }}>{applications.length} total</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {applications.length > 0 ? applications.map(app => (
                <div key={app.id} className="card" style={{ padding: "1.25rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.25rem" }}>{app.jobTitle}</p>
                      <p style={{ color: "#fbbf24", fontSize: "0.8rem", marginBottom: "0.375rem" }}>{app.company}</p>
                      <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>Applied {app.appliedAt}</p>
                    </div>
                    <span style={{ background: (statusColors[app.status] || "#6b7280") + "15", color: statusColors[app.status] || "#6b7280", border: `1px solid ${statusColors[app.status] || "#6b7280"}30`, fontSize: "0.7rem", fontWeight: 700, padding: "0.25rem 0.625rem", borderRadius: 9999, flexShrink: 0 }}>
                      {app.status}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div style={{ marginTop: "0.875rem" }}>
                    <div style={{ display: "flex", gap: "0.25rem" }}>
                      {["Pending", "Reviewing", "Shortlisted", "Interview", "Offered"].map((s, i) => {
                        const steps = ["Pending", "Reviewing", "Shortlisted", "Interview", "Offered"];
                        const currentIdx = steps.indexOf(app.status);
                        const done = i <= currentIdx && app.status !== "Rejected";
                        return (
                          <div key={s} style={{ flex: 1, height: 4, borderRadius: 9999, background: done ? statusColors[app.status] || "#f59e0b" : "var(--border)", transition: "background 0.3s" }} />
                        );
                      })}
                    </div>
                  </div>
                </div>
              )) : (
                <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>
                  <Briefcase size={40} style={{ margin: "0 auto 1rem", opacity: 0.2 }} />
                  <p>No applications yet</p>
                  <Link href="/"><button className="btn-outline" style={{ marginTop: "1rem", fontSize: "0.8rem" }}>Browse Jobs</button></Link>
                </div>
              )}
            </div>
          </div>

          {/* Saved jobs */}
          <div>
            <h2 style={{ fontWeight: 700, marginBottom: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              Saved Jobs
              <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: 400 }}>{savedJobsList.length} saved</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {savedJobsList.length > 0 ? savedJobsList.map(job => (
                <Link key={job.id} href={`/jobs/${job.id}`} style={{ textDecoration: "none" }}>
                  <div className="card" style={{ padding: "1.25rem", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#f59e0b40"}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                      <span style={{ fontSize: "1.75rem" }}>{job.companyLogo}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{job.title}</p>
                        <p style={{ color: "#fbbf24", fontSize: "0.78rem" }}>{job.company}</p>
                        <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{job.salary} · {job.workMode}</p>
                      </div>
                      <ChevronRight size={14} color="var(--muted)" />
                    </div>
                  </div>
                </Link>
              )) : (
                <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>
                  <BookmarkCheck size={40} style={{ margin: "0 auto 1rem", opacity: 0.2 }} />
                  <p>No saved jobs</p>
                  <Link href="/"><button className="btn-outline" style={{ marginTop: "1rem", fontSize: "0.8rem" }}>Browse Jobs</button></Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recommended jobs */}
        <div style={{ marginTop: "2.5rem" }}>
          <h2 style={{ fontWeight: 700, marginBottom: "1.25rem" }}>Recommended for You</h2>
          <div style={{ display: "grid", gap: "1rem" }}>
            {jobs.filter(j => j.featured).slice(0, 3).map(job => <JobCard key={job.id} job={job} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
