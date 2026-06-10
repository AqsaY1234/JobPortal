"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { User, Mail, MapPin, Briefcase, Github, Linkedin, Globe, Edit3, Save, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoggedIn } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    title: "Full Stack Developer",
    bio: "Passionate developer with 2+ years of experience building scalable web applications.",
    location: "Karachi, Pakistan",
    phone: "+92-300-0000000",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    experience: "1-2 years",
    linkedin: "linkedin.com/in/aqsatabassum",
    github: "github.com/aqsatabassum",
    portfolio: "aqsatabassum.dev",
  });
  const [skillInput, setSkillInput] = useState("");

  if (!isLoggedIn) { router.push("/auth/login"); return null; }

  const handleSave = () => {
    setEditing(false);
    toast.success("Profile updated!");
  };

  return (
    <div style={{ padding: "2rem 1.5rem" }}>
      <div className="page-container" style={{ maxWidth: 800 }}>
        <button className="btn-ghost" style={{ marginBottom: "1.5rem" }} onClick={() => router.back()}>
          <ArrowLeft size={16} />Back
        </button>

        {/* Profile header */}
        <div className="card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
              <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#f59e0b,#f97316)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: 700, color: "white" }}>
                {user?.name?.charAt(0)}
              </div>
              <div>
                <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>{user?.name}</h1>
                {editing ? (
                  <input value={profile.title} onChange={e => setProfile({ ...profile, title: e.target.value })} style={{ marginTop: "0.375rem", padding: "0.375rem 0.75rem", fontSize: "0.875rem", borderRadius: 8, width: 250 }} />
                ) : (
                  <p style={{ color: "#fbbf24", fontWeight: 500, marginTop: "0.25rem" }}>{profile.title}</p>
                )}
                <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.8rem", color: "var(--muted)" }}><Mail size={13} />{user?.email}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: "0.8rem", color: "var(--muted)" }}><MapPin size={13} />{profile.location}</span>
                </div>
              </div>
            </div>
            <button className={editing ? "btn-primary" : "btn-outline"} onClick={() => editing ? handleSave() : setEditing(true)} style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}>
              {editing ? <><Save size={14} />Save Changes</> : <><Edit3 size={14} />Edit Profile</>}
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          {/* Bio & details */}
          <div className="card" style={{ padding: "1.5rem" }}>
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>About Me</h3>
            {editing ? (
              <textarea rows={4} value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} />
            ) : (
              <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>{profile.bio}</p>
            )}
            <div style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { icon: MapPin, label: "Location", key: "location" },
                { icon: Briefcase, label: "Experience", key: "experience" },
                { icon: Linkedin, label: "LinkedIn", key: "linkedin" },
                { icon: Github, label: "GitHub", key: "github" },
                { icon: Globe, label: "Portfolio", key: "portfolio" },
              ].map(({ icon: Icon, label, key }) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <Icon size={15} color="#fbbf24" style={{ flexShrink: 0 }} />
                  {editing ? (
                    <input value={profile[key as keyof typeof profile] as string} onChange={e => setProfile({ ...profile, [key]: e.target.value })} style={{ padding: "0.375rem 0.625rem", fontSize: "0.8rem", borderRadius: 8 }} />
                  ) : (
                    <span style={{ fontSize: "0.825rem", color: "var(--muted)" }}>{profile[key as keyof typeof profile] as string}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="card" style={{ padding: "1.5rem" }}>
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
              {profile.skills.map((s, i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: 5, background: "#f59e0b15", border: "1px solid #f59e0b30", borderRadius: 9999, padding: "0.3rem 0.75rem", fontSize: "0.8rem", color: "#fbbf24" }}>
                  {s}
                  {editing && <button onClick={() => setProfile({ ...profile, skills: profile.skills.filter((_, j) => j !== i) })} style={{ background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer", padding: 0, lineHeight: 1 }}>×</button>}
                </span>
              ))}
            </div>
            {editing && (
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && skillInput.trim()) { setProfile({ ...profile, skills: [...profile.skills, skillInput.trim()] }); setSkillInput(""); } }} placeholder="Add skill + Enter" style={{ fontSize: "0.8rem", padding: "0.5rem 0.75rem", borderRadius: 8 }} />
              </div>
            )}

            {/* Resume section */}
            <div style={{ marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Resume</h3>
              <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: "2rem", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = "#f59e0b40"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"}
                onClick={() => toast.success("File upload would open here")}
              >
                <User size={28} color="var(--muted)" style={{ margin: "0 auto 0.75rem" }} />
                <p style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Click to upload your resume (PDF)</p>
                <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.375rem" }}>Max 5MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
