"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Briefcase, DollarSign, Clock, Users, Bookmark, BookmarkCheck, Building2, Check, X, ArrowLeft, ExternalLink, Share2 } from "lucide-react";
import { getJobById, getJobsByCompany, getCompanyById } from "@/lib/data";
import { useJobStore, useAuthStore } from "@/lib/store";
import { JobCard } from "@/components/job/JobCard";
import toast from "react-hot-toast";

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const job = getJobById(id);
  const router = useRouter();
  const { toggleSave, isSaved, applyToJob, hasApplied } = useJobStore();
  const { isLoggedIn, user } = useAuthStore();
  const [applyModal, setApplyModal] = useState(false);
  const [form, setForm] = useState({ coverLetter: "" });
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  if (!job) return (
    <div style={{ textAlign: "center", padding: "5rem", color: "var(--muted)" }}>
      <p>Job not found</p>
      <button className="btn-outline" style={{ marginTop: "1rem" }} onClick={() => router.push("/")}>Back to Jobs</button>
    </div>
  );

  const company = getCompanyById(job.companyId);
  const similarJobs = getJobsByCompany(job.companyId).filter(j => j.id !== job.id).slice(0, 2);
  const saved = isSaved(job.id);
  const alreadyApplied = hasApplied(job.id) || applied;

  const handleApply = async () => {
    if (!isLoggedIn) { toast.error("Please sign in to apply"); router.push("/auth/login"); return; }
    setApplying(true);
    await new Promise(r => setTimeout(r, 1500));
    applyToJob({ id: `app-${Date.now()}`, jobId: job.id, jobTitle: job.title, company: job.company, seekerId: user?.id || "", seekerName: user?.name || "", seekerEmail: user?.email || "", appliedAt: new Date().toISOString().split("T")[0], status: "Pending", coverLetter: form.coverLetter });
    setApplying(false);
    setApplied(true);
    setApplyModal(false);
    toast.success("Application submitted! 🎉");
  };

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container">
        <button className="btn-ghost" style={{ marginBottom: "1.5rem" }} onClick={() => router.back()}>
          <ArrowLeft size={16} />Back to Jobs
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "2rem", alignItems: "start" }}>
          {/* Left */}
          <div>
            {/* Job header */}
            <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <div style={{ width: 60, height: 60, borderRadius: 14, background: "#1f2937", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>{job.companyLogo}</div>
                  <div>
                    <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.375rem" }}>{job.title}</h1>
                    <p style={{ color: "#fbbf24", fontWeight: 600, marginBottom: "0.625rem" }}>{job.company}</p>
                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", color: "var(--muted)", fontSize: "0.8rem" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPin size={13} />{job.location}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><DollarSign size={13} />{job.salary}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Briefcase size={13} />{job.experience}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Clock size={13} />Posted {job.postedAt}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Users size={13} />{job.applicants} applicants</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={() => { toggleSave(job.id); toast.success(saved ? "Removed" : "Saved!"); }} className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 10, padding: "0.5rem 0.75rem" }}>
                    {saved ? <BookmarkCheck size={16} color="#f59e0b" /> : <Bookmark size={16} />}
                  </button>
                  <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied!"); }} className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 10, padding: "0.5rem 0.75rem" }}>
                    <Share2 size={16} />
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                <span className="badge-success">{job.type}</span>
                <span className="badge-blue">{job.workMode}</span>
                <span className="badge-amber">{job.category}</span>
                <span style={{ background: "#f43f5e15", color: "#f43f5e", border: "1px solid #f43f5e30", fontSize: "0.7rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: 9999 }}>Deadline: {job.deadline}</span>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "0.875rem" }} onClick={() => alreadyApplied ? null : setApplyModal(true)} disabled={alreadyApplied}>
                  {alreadyApplied ? <><Check size={16} />Applied</> : "Apply Now →"}
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="card" style={{ padding: "1.75rem", marginBottom: "1.5rem" }}>
              <h2 style={{ fontWeight: 700, marginBottom: "1rem" }}>Job Description</h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>{job.description}</p>

              <h3 style={{ fontWeight: 600, marginBottom: "0.875rem" }}>Responsibilities</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {job.responsibilities.map((r, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", color: "var(--muted)", fontSize: "0.875rem" }}>
                    <Check size={14} color="#10b981" style={{ marginTop: 2, flexShrink: 0 }} />{r}
                  </li>
                ))}
              </ul>

              <h3 style={{ fontWeight: 600, marginBottom: "0.875rem" }}>Requirements</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {job.requirements.map((r, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", color: "var(--muted)", fontSize: "0.875rem" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", marginTop: 6, flexShrink: 0 }} />{r}
                  </li>
                ))}
              </ul>

              <h3 style={{ fontWeight: 600, marginBottom: "0.875rem" }}>Skills Required</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {job.skills.map(s => <span key={s} className="tag">{s}</span>)}
              </div>

              <h3 style={{ fontWeight: 600, marginBottom: "0.875rem" }}>Benefits</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                {job.benefits.map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--muted)" }}>
                    <Check size={13} color="#10b981" />{b}
                  </div>
                ))}
              </div>
            </div>

            {/* Similar jobs */}
            {similarJobs.length > 0 && (
              <div>
                <h2 style={{ fontWeight: 700, marginBottom: "1rem" }}>More from {job.company}</h2>
                {similarJobs.map(j => <JobCard key={j.id} job={j} />)}
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div style={{ position: "sticky", top: 80 }}>
            {/* Apply card */}
            <div className="card" style={{ padding: "1.5rem", marginBottom: "1.25rem" }}>
              <p style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.375rem" }}>{job.salary}</p>
              <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: "1.25rem" }}>per year · {job.type}</p>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.875rem", marginBottom: "0.75rem" }} onClick={() => alreadyApplied ? null : setApplyModal(true)} disabled={alreadyApplied}>
                {alreadyApplied ? <><Check size={16} />Already Applied</> : "Apply for This Job"}
              </button>
              <button onClick={() => { toggleSave(job.id); toast.success(saved ? "Removed" : "Saved!"); }} className="btn-outline" style={{ width: "100%", justifyContent: "center" }}>
                {saved ? <><BookmarkCheck size={15} />Saved</> : <><Bookmark size={15} />Save Job</>}
              </button>
            </div>

            {/* Company card */}
            {company && (
              <div className="card" style={{ padding: "1.5rem" }}>
                <h3 style={{ fontWeight: 700, marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}><Building2 size={16} color="#fbbf24" />About {company.name}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "2.5rem" }}>{company.logo}</span>
                  <div>
                    <p style={{ fontWeight: 600 }}>{company.name}</p>
                    <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>{company.industry}</p>
                  </div>
                </div>
                <p style={{ color: "var(--muted)", fontSize: "0.825rem", lineHeight: 1.7, marginBottom: "1rem" }}>{company.description}</p>
                {[["Founded", company.founded], ["Company Size", company.size + " employees"], ["Location", company.location], ["Open Roles", company.openJobs + " positions"]].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem", fontSize: "0.8rem" }}>
                    <span style={{ color: "var(--muted)" }}>{label}</span>
                    <span style={{ fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
                <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, color: "#fbbf24", fontSize: "0.825rem", textDecoration: "none", marginTop: "0.75rem" }}>
                  <ExternalLink size={13} />{company.website}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {applyModal && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }} onClick={() => setApplyModal(false)} />
          <div className="card" style={{ position: "relative", zIndex: 1, padding: "2rem", width: "100%", maxWidth: 500, borderRadius: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem" }}>Apply for Position</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>{job.title} · {job.company}</p>
              </div>
              <button onClick={() => setApplyModal(false)} className="btn-ghost"><X size={18} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label>Cover Letter (recommended)</label>
                <textarea rows={5} value={form.coverLetter} onChange={e => setForm({ ...form, coverLetter: e.target.value })} placeholder={`Dear ${job.company} Team,\n\nI am excited to apply for the ${job.title} position...`} />
              </div>
              <button className="btn-primary" style={{ justifyContent: "center", padding: "0.875rem" }} onClick={handleApply} disabled={applying}>
                {applying ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />Submitting...</> : "Submit Application →"}
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}
