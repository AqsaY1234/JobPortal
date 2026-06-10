"use client";
import Link from "next/link";
import { MapPin, Briefcase, DollarSign, Clock, Users, Bookmark, BookmarkCheck } from "lucide-react";
import { Job } from "@/types";
import { useJobStore } from "@/lib/store";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  "Full-time": "#10b981", "Remote": "#06b6d4", "Part-time": "#f59e0b",
  "Contract": "#a78bfa", "Internship": "#f43f5e",
};

export function JobCard({ job }: { job: Job }) {
  const { toggleSave, isSaved } = useJobStore();
  const saved = isSaved(job.id);

  return (
    <Link href={`/jobs/${job.id}`} style={{ textDecoration: "none", display: "block" }}>
      <div className="card job-card" style={{ padding: "1.5rem", cursor: "pointer", borderColor: job.featured ? "#f59e0b20" : "var(--border)", background: job.featured ? "rgba(245,158,11,0.02)" : "var(--card)" }}
        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#f59e0b40"}
        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = job.featured ? "#f59e0b20" : "var(--border)"}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flex: 1 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "#1f2937", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>
              {job.companyLogo}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                <h3 style={{ fontWeight: 600, fontSize: "0.95rem" }}>{job.title}</h3>
                {job.featured && <span style={{ background: "#f59e0b20", color: "#f59e0b", fontSize: "0.6rem", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: 6 }}>FEATURED</span>}
              </div>
              <p style={{ color: "#fbbf24", fontSize: "0.825rem", fontWeight: 500, marginBottom: "0.625rem" }}>{job.company}</p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", color: "var(--muted)", fontSize: "0.78rem" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPin size={12} />{job.location}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><DollarSign size={12} />{job.salary}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Briefcase size={12} />{job.experience}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Clock size={12} />{job.postedAt}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Users size={12} />{job.applicants} applicants</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.625rem", flexShrink: 0 }}>
            <button onClick={e => { e.preventDefault(); toggleSave(job.id); toast.success(saved ? "Removed from saved" : "Job saved!"); }} style={{ background: "transparent", border: "none", cursor: "pointer", color: saved ? "#f59e0b" : "var(--muted)", transition: "color 0.2s" }}>
              {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>
            <span style={{ background: (statusColors[job.type] || "#6b7280") + "15", color: statusColors[job.type] || "#6b7280", border: `1px solid ${statusColors[job.type] || "#6b7280"}30`, fontSize: "0.7rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: 9999 }}>{job.type}</span>
            <span style={{ background: "#ffffff08", color: "var(--muted)", fontSize: "0.7rem", padding: "0.2rem 0.5rem", borderRadius: 6 }}>{job.workMode}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap", marginTop: "1rem" }}>
          {job.skills.slice(0, 5).map(s => <span key={s} className="tag">{s}</span>)}
          {job.skills.length > 5 && <span className="tag">+{job.skills.length - 5}</span>}
        </div>
      </div>
    </Link>
  );
}
