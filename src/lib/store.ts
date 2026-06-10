import { create } from "zustand";
import { User, Application, Job } from "@/types";
import { mockApplications } from "./data";

interface AuthStore {
  user: User | null;
  isLoggedIn: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoggedIn: false,
  login: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
}));

interface JobStore {
  savedJobs: string[];
  applications: Application[];
  toggleSave: (jobId: string) => void;
  isSaved: (jobId: string) => boolean;
  applyToJob: (application: Application) => void;
  hasApplied: (jobId: string) => boolean;
  getApplications: () => Application[];
  updateApplicationStatus: (id: string, status: Application["status"]) => void;
}

export const useJobStore = create<JobStore>((set, get) => ({
  savedJobs: [],
  applications: mockApplications,
  toggleSave: (jobId) => set((s) => ({
    savedJobs: s.savedJobs.includes(jobId)
      ? s.savedJobs.filter(id => id !== jobId)
      : [...s.savedJobs, jobId],
  })),
  isSaved: (jobId) => get().savedJobs.includes(jobId),
  applyToJob: (application) => set((s) => ({
    applications: [...s.applications, application],
  })),
  hasApplied: (jobId) => get().applications.some(a => a.jobId === jobId),
  getApplications: () => get().applications,
  updateApplicationStatus: (id, status) => set((s) => ({
    applications: s.applications.map(a => a.id === id ? { ...a, status } : a),
  })),
}));
