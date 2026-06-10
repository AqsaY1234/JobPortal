export type UserRole = "seeker" | "employer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  joinedAt: string;
}

export interface SeekerProfile {
  userId: string;
  title: string;
  bio: string;
  location: string;
  phone: string;
  skills: string[];
  experience: string;
  resumeUrl?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export interface EmployerProfile {
  userId: string;
  companyName: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
  logo: string;
  founded: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  companyId: string;
  location: string;
  type: "Full-time" | "Part-time" | "Remote" | "Contract" | "Internship";
  workMode: "Remote" | "Onsite" | "Hybrid";
  salary: string;
  salaryMin: number;
  salaryMax: number;
  experience: string;
  category: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  skills: string[];
  postedAt: string;
  deadline: string;
  status: "active" | "closed" | "draft";
  applicants: number;
  featured: boolean;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  seekerId: string;
  seekerName: string;
  seekerEmail: string;
  appliedAt: string;
  status: "Pending" | "Reviewing" | "Shortlisted" | "Interview" | "Offered" | "Rejected";
  coverLetter: string;
  resumeUrl?: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  website: string;
  description: string;
  founded: string;
  openJobs: number;
  rating: number;
  reviews: number;
}
