"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Users, Briefcase, Eye, Edit, Trash2, Check, X, BarChart3, TrendingUp } from "lucide-react";
import { useAuthStore, useJobStore } from "@/lib/store";
import { jobs as allJobs, mockApplications } from "@/lib/data";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  Pending: "#6b7280", Reviewing: "#06b6d4", Shortlisted: "#f59e0b",
  Interview: "#a78bfa", Offered: "#10b981", Rejected: "#f43f5e",
};

export default function EmployerDashboard() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuthStore();
  const { updateApplicationStatus } = useJobStore();
  const [activeTab, setActiveTab] = useState<"overview" | "jobs" | "applicants" | "post">("overview");
  const [postForm, setPostForm] = useState({ title: "", location: "", type: "Full-time", salary: "", description: "", skills: "", experience: "" });
  const [posting, setPosting] = useState(false);
  const [postedJobs, setPostedJobs] = useState(allJobs.slice(0, 3));
  const [appStatuses, setAppStatuses] = useState<Record<string, string>>(Object.fromEntries(mockApplications.map(a => [a.id, a.status])));

  if (!isLoggedIn) { router.push("/auth/login"); return null; }

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPosting(true);
    await new Promise(r => setTimeout(r, 1500));
    setPosting(false);
    toast.success("Job posted successfully! 🎉");
    setActiveTab("jobs");
    setPostForm({ title: "", location: "", type: "Full-time", salary: "", description: "", skills: "", experience: "" });
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "jobs", label: "My Jobs", icon: Briefcase },
    { id: "applicants", label: "Applicants", icon: Users },
    { id: "post", label: "Post Job", icon: Plus },
  ];

  const totalApplicants = mockApplications.length;
  const shortlisted = mockApplications.filter(a => a.status === "Shortlisted").length;

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 700 }}>Employer Dashboard</h1>
            <p style={{ color: "var(--muted)", marginTop: "0.25rem" }}>{user?.name} · Manage your job postings</p>
          </div>
          <button className="btn-primary" onClick={() => setActiveTab("post")}><Plus size={15} />Post New Job</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "0.25rem", marginBottom: "2rem", borderBottom: "1px solid var(--border)" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id as typeof activeTab)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.25rem", background: "transparent", border: "none", cursor: "pointer", fontWeight: activeTab === t.id ? 600 : 400, color: activeTab === t.id ? "#fbbf24" : "var(--muted)", borderBottom: `2px solid ${activeTab === t.id ? "#f59e0b" : "transparent"}`, marginBottom: "-1px", fontSize: "0.875rem", transition: "all 0.2s" }}>
              <t.icon size={15} />{t.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { label: "Active Jobs", value: postedJobs.length, color: "#f59e0b", icon: Briefcase },
                { label: "Total Applicants", value: totalApplicants, color: "#06b6d4", icon: Users },
                { label: "Shortlisted", value: shortlisted, color: "#10b981", icon: Check },
                { label: "Avg. Applicants/Job", value: Math.round(totalApplicants / postedJobs.length), color: "#a78bfa", icon: TrendingUp },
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
              <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Recent Applications</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {mockApplications.slice(0, 5).map(app => (
                  <div key={app.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.875rem", background: "var(--bg)", borderRadius: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#f59e0b20", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.875rem", color: "#fbbf24" }}>
                        {app.seekerName.charAt(0)}
                      </div>
                      <div>
                        <p style={{ fontWeight: 500, fontSize: "0.875rem" }}>{app.seekerName}</p>
                        <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{app.jobTitle} · {app.appliedAt}</p>
                      </div>
                    </div>
                    <span style={{ background: (statusColors[app.status] || "#6b7280") + "15", color: statusColors[app.status] || "#6b7280", fontSize: "0.7rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: 9999, border: `1px solid ${statusColors[app.status] || "#6b7280"}30` }}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MY JOBS */}
        {activeTab === "jobs" && (
          <div>
            <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>{postedJobs.length} active job postings</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {postedJobs.map(job => (
                <div key={job.id} className="card" style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.375rem" }}>
                        <h3 style={{ fontWeight: 600 }}>{job.title}</h3>
                        <span className="badge-success">{job.status}</span>
                      </div>
                      <p style={{ color: "var(--muted)", fontSize: "0.825rem", marginBottom: "0.75rem" }}>
                        {job.location} · {job.type} · {job.salary} · Deadline: {job.deadline}
                      </p>
                      <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.8rem", color: "var(--muted)" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Users size={13} />{job.applicants} applicants</span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Eye size={13} />{job.applicants * 12} views</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 8 }} onClick={() => toast.success("Edit job...")}><Edit size={14} /></button>
                      <button className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 8, color: "#f43f5e" }} onClick={() => { setPostedJobs(prev => prev.filter(j => j.id !== job.id)); toast.success("Job deleted"); }}><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* APPLICANTS */}
        {activeTab === "applicants" && (
          <div>
            <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>{mockApplications.length} total applications</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {mockApplications.map(app => (
                <div key={app.id} className="card" style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#f59e0b,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white" }}>
                        {app.seekerName.charAt(0)}
                      </div>
                      <div>
                        <p style={{ fontWeight: 600 }}>{app.seekerName}</p>
                        <p style={{ color: "var(--muted)", fontSize: "0.825rem" }}>{app.seekerEmail}</p>
                        <p style={{ color: "#fbbf24", fontSize: "0.78rem", marginTop: "0.125rem" }}>Applied for: {app.jobTitle}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                      <p style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{app.appliedAt}</p>
                      <select value={appStatuses[app.id]} onChange={e => { setAppStatuses(prev => ({ ...prev, [app.id]: e.target.value })); updateApplicationStatus(app.id, e.target.value as typeof app.status); toast.success(`Status updated to ${e.target.value}`); }} style={{ width: "auto", padding: "0.375rem 0.75rem", fontSize: "0.8rem", borderRadius: 8, background: "var(--card)" }}>
                        {["Pending","Reviewing","Shortlisted","Interview","Offered","Rejected"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  {app.coverLetter && (
                    <div style={{ marginTop: "1rem", padding: "0.875rem", background: "var(--bg)", borderRadius: 10 }}>
                      <p style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.6 }}>{app.coverLetter}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* POST JOB */}
        {activeTab === "post" && (
          <div style={{ maxWidth: 700 }}>
            <h2 style={{ fontWeight: 700, marginBottom: "0.5rem" }}>Post a New Job</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginBottom: "2rem" }}>Fill in the details to attract the right candidates</p>
            <form onSubmit={handlePost} className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                <div style={{ gridColumn: "1/-1" }}><label>Job Title *</label><input required value={postForm.title} onChange={e => setPostForm({ ...postForm, title: e.target.value })} placeholder="e.g. Senior Full Stack Developer" /></div>
                <div><label>Location *</label><input required value={postForm.location} onChange={e => setPostForm({ ...postForm, location: e.target.value })} placeholder="Remote / New York, US" /></div>
                <div>
                  <label>Job Type</label>
                  <select value={postForm.type} onChange={e => setPostForm({ ...postForm, type: e.target.value })}>
                    {["Full-time","Part-time","Remote","Contract","Internship"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div><label>Salary Range</label><input value={postForm.salary} onChange={e => setPostForm({ ...postForm, salary: e.target.value })} placeholder="e.g. $80k–$120k" /></div>
                <div>
                  <label>Experience Required</label>
                  <select value={postForm.experience} onChange={e => setPostForm({ ...postForm, experience: e.target.value })}>
                    <option value="">Select...</option>
                    {["0-1 years","1-3 years","3-5 years","5+ years"].map(e => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: "1/-1" }}><label>Required Skills (comma separated)</label><input value={postForm.skills} onChange={e => setPostForm({ ...postForm, skills: e.target.value })} placeholder="React, Node.js, TypeScript, PostgreSQL..." /></div>
                <div style={{ gridColumn: "1/-1" }}><label>Job Description *</label><textarea required rows={6} value={postForm.description} onChange={e => setPostForm({ ...postForm, description: e.target.value })} placeholder="Describe the role, responsibilities, requirements, and what makes your company a great place to work..." /></div>
              </div>
              <button className="btn-primary" type="submit" disabled={posting} style={{ justifyContent: "center", padding: "0.875rem" }}>
                {posting ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Posting...</> : <><Plus size={16} />Post Job</>}
              </button>
            </form>
          </div>
        )}
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}
