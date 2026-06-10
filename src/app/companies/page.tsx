"use client";
import { useState } from "react";
import { Search, MapPin, Users, Briefcase, Star, ExternalLink } from "lucide-react";
import { companies, getJobsByCompany } from "@/lib/data";
import Link from "next/link";

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ fontFamily: "JetBrains Mono,monospace", fontSize: "0.7rem", color: "#f59e0b", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Top Companies</p>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem" }}>Find Your Perfect Employer</h1>
          <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>Explore companies actively hiring right now</p>
          <div style={{ maxWidth: 500, margin: "0 auto", position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search companies or industries..." style={{ paddingLeft: "2.75rem" }} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: "1.5rem" }}>
          {filtered.map(company => {
            const companyJobs = getJobsByCompany(company.id);
            return (
              <div key={company.id} className="card" style={{ padding: "1.75rem", transition: "all 0.2s", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#f59e0b40"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLDivElement).style.transform = ""; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: "#1f2937", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
                    {company.logo}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <h3 style={{ fontWeight: 700 }}>{company.name}</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Star size={13} fill="#f59e0b" color="#f59e0b" />
                        <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>{company.rating}</span>
                        <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>({company.reviews})</span>
                      </div>
                    </div>
                    <p style={{ color: "#fbbf24", fontSize: "0.825rem", marginTop: "0.125rem" }}>{company.industry}</p>
                  </div>
                </div>

                <p style={{ color: "var(--muted)", fontSize: "0.825rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>{company.description}</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.625rem", marginBottom: "1.25rem" }}>
                  {[
                    { icon: MapPin, text: company.location },
                    { icon: Users, text: company.size + " employees" },
                    { icon: Briefcase, text: "Founded " + company.founded },
                    { icon: Star, text: company.openJobs + " open roles" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.775rem", color: "var(--muted)" }}>
                      <Icon size={12} />{text}
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <Link href={`/?company=${company.name}`} style={{ textDecoration: "none", flex: 1 }}>
                    <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.625rem" }}>
                      View {company.openJobs} Jobs
                    </button>
                  </Link>
                  <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer">
                    <button className="btn-ghost" style={{ border: "1px solid var(--border)", borderRadius: 10, padding: "0.625rem 0.75rem" }}>
                      <ExternalLink size={14} />
                    </button>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
