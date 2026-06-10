"use client";
import { useState } from "react";
import { Search, MapPin, Filter, Briefcase, Building2, Users, TrendingUp, ChevronRight, Star } from "lucide-react";
import { jobs, categories, jobTypes, workModes, companies } from "@/lib/data";
import { JobCard } from "@/components/job/JobCard";
import Link from "next/link";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All Types");
  const [activeMode, setActiveMode] = useState("All");
  const [salaryMin, setSalaryMin] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  let filtered = jobs.filter(j => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()) || j.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchLocation = !location || j.location.toLowerCase().includes(location.toLowerCase());
    const matchCat = activeCategory === "All" || j.category === activeCategory;
    const matchType = activeType === "All Types" || j.type === activeType;
    const matchMode = activeMode === "All" || j.workMode === activeMode;
    const matchSalary = j.salaryMin >= salaryMin;
    return matchSearch && matchLocation && matchCat && matchType && matchMode && matchSalary;
  });

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: "4rem 1.5rem 3rem", background: "linear-gradient(180deg,#0d1117 0%,var(--bg) 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle,#f59e0b10,transparent)", filter: "blur(60px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "10%", right: "10%", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle,#f9731610,transparent)", filter: "blur(60px)", pointerEvents: "none" }} />
        <div className="page-container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "0.375rem 1rem", borderRadius: 9999, background: "#f59e0b10", border: "1px solid #f59e0b30", marginBottom: "1.5rem" }}>
            <TrendingUp size={13} color="#f59e0b" />
            <span style={{ fontSize: "0.75rem", color: "#f59e0b", fontWeight: 600 }}>10,000+ Jobs Available Now</span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.75rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1.25rem" }}>
            Find Your{" "}
            <span style={{ background: "linear-gradient(135deg,#f59e0b,#f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Dream Job
            </span>{" "}Today
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "1.1rem", marginBottom: "2.5rem", maxWidth: 500, margin: "0 auto 2.5rem" }}>
            Discover opportunities at top companies. Apply in one click, track your applications.
          </p>

          {/* Search bar */}
          <div className="glass" style={{ maxWidth: 850, margin: "0 auto 2rem", borderRadius: 16, padding: "0.75rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <div style={{ flex: 2, minWidth: 200, position: "relative" }}>
              <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, company, or skill..." style={{ paddingLeft: "2.5rem", background: "transparent", border: "none", outline: "none" }} />
            </div>
            <div style={{ width: 1, background: "var(--border)", alignSelf: "stretch" }} />
            <div style={{ flex: 1, minWidth: 150, position: "relative" }}>
              <MapPin size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location..." style={{ paddingLeft: "2.5rem", background: "transparent", border: "none", outline: "none" }} />
            </div>
            <button className="btn-primary" style={{ borderRadius: 10 }}>Search Jobs</button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            {[{ icon: Briefcase, label: `${jobs.length} Active Jobs` }, { icon: Building2, label: `${companies.length} Companies` }, { icon: Users, label: "50k+ Job Seekers" }, { icon: TrendingUp, label: "92% Placement Rate" }].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: "0.875rem" }}>
                <Icon size={16} color="#f59e0b" />{label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: "2rem 1.5rem 5rem" }}>
        <div className="page-container">
          {/* Filters */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 8, padding: "0.4rem 0.875rem" }} onClick={() => setShowFilters(!showFilters)}>
              <Filter size={14} />Filters
            </button>
            {categories.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)} style={{ padding: "0.4rem 1rem", borderRadius: 9999, border: "1px solid", borderColor: activeCategory === c ? "#f59e0b" : "var(--border)", background: activeCategory === c ? "#f59e0b20" : "transparent", color: activeCategory === c ? "#fbbf24" : "var(--muted)", fontSize: "0.8rem", cursor: "pointer", transition: "all 0.2s" }}>{c}</button>
            ))}
          </div>

          {showFilters && (
            <div className="card" style={{ padding: "1.25rem", marginBottom: "1.5rem", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 150 }}>
                <label>Job Type</label>
                <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap", marginTop: "0.375rem" }}>
                  {jobTypes.map(t => <button key={t} onClick={() => setActiveType(t)} style={{ padding: "0.3rem 0.75rem", borderRadius: 9999, border: "1px solid", borderColor: activeType === t ? "#f59e0b" : "var(--border)", background: activeType === t ? "#f59e0b20" : "transparent", color: activeType === t ? "#fbbf24" : "var(--muted)", fontSize: "0.75rem", cursor: "pointer" }}>{t}</button>)}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 150 }}>
                <label>Work Mode</label>
                <div style={{ display: "flex", gap: "0.375rem", marginTop: "0.375rem" }}>
                  {workModes.map(m => <button key={m} onClick={() => setActiveMode(m)} style={{ padding: "0.3rem 0.75rem", borderRadius: 9999, border: "1px solid", borderColor: activeMode === m ? "#f59e0b" : "var(--border)", background: activeMode === m ? "#f59e0b20" : "transparent", color: activeMode === m ? "#fbbf24" : "var(--muted)", fontSize: "0.75rem", cursor: "pointer" }}>{m}</button>)}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 200 }}>
                <label>Min Salary: ${salaryMin.toLocaleString()}</label>
                <input type="range" min={0} max={150000} step={5000} value={salaryMin} onChange={e => setSalaryMin(Number(e.target.value))} style={{ padding: 0, background: "transparent", border: "none", marginTop: "0.5rem", accentColor: "#f59e0b" }} />
              </div>
            </div>
          )}

          <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
            Showing <strong style={{ color: "var(--text)" }}>{filtered.length}</strong> jobs
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {filtered.length > 0 ? filtered.map(job => <JobCard key={job.id} job={job} />) : (
              <div style={{ textAlign: "center", padding: "4rem", color: "var(--muted)" }}>
                <Briefcase size={48} style={{ margin: "0 auto 1rem", opacity: 0.2 }} />
                <p style={{ fontWeight: 500 }}>No jobs found</p>
                <button className="btn-outline" style={{ marginTop: "1rem" }} onClick={() => { setSearch(""); setActiveCategory("All"); setActiveType("All Types"); }}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section style={{ padding: "4rem 1.5rem", borderTop: "1px solid var(--border)", background: "#0d1117" }}>
        <div className="page-container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1.5rem" }}>Top Hiring Companies</h2>
            <Link href="/companies" style={{ color: "#fbbf24", fontSize: "0.875rem", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>View all <ChevronRight size={14} /></Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "1rem" }}>
            {companies.map(c => (
              <Link key={c.id} href={`/companies`} style={{ textDecoration: "none" }}>
                <div className="card" style={{ padding: "1.25rem", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#f59e0b40"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLDivElement).style.transform = ""; }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "0.875rem" }}>
                    <span style={{ fontSize: "2rem" }}>{c.logo}</span>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{c.name}</p>
                      <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{c.industry}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem" }}>
                    <span style={{ color: "#fbbf24" }}>{c.openJobs} open roles</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 3, color: "var(--muted)" }}>
                      <Star size={11} fill="#f59e0b" color="#f59e0b" />{c.rating}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
