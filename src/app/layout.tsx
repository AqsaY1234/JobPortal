import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "TalentBridge — Find Your Dream Job",
  description: "Connect with top companies hiring now. Search thousands of jobs, apply with one click, and track your applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ToastProvider />
        <Navbar />
        <main style={{ paddingTop: "64px", minHeight: "100vh" }}>{children}</main>
        <footer style={{ borderTop: "1px solid var(--border)", padding: "2rem 1.5rem", textAlign: "center" }}>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>
            © 2024 TalentBridge · Built by{" "}
            <a href="https://github.com/aqsatabassum" style={{ color: "#fbbf24", textDecoration: "none" }}>Aqsa Tabassum</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
