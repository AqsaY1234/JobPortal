"use client";
import { Toaster } from "react-hot-toast";
export function ToastProvider() {
  return (
    <Toaster position="top-right" toastOptions={{
      style: { background: "#111827", color: "#f9fafb", border: "1px solid #1f2937", borderRadius: "12px", fontSize: "0.875rem" },
      success: { iconTheme: { primary: "#10b981", secondary: "#fff" } },
      error: { iconTheme: { primary: "#f43f5e", secondary: "#fff" } },
    }} />
  );
}
