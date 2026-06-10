import { Job, Company, Application } from "@/types";

export const companies: Company[] = [
  { id: "c1", name: "TechCorp Inc.", logo: "🏢", industry: "Technology", size: "500-1000", location: "San Francisco, US", website: "techcorp.com", description: "Leading tech company building next-gen software solutions for enterprise clients worldwide.", founded: "2015", openJobs: 12, rating: 4.8, reviews: 234 },
  { id: "c2", name: "StartupLab", logo: "🚀", industry: "SaaS", size: "10-50", location: "New York, US", website: "startuplab.io", description: "Fast-growing SaaS startup disrupting the project management space.", founded: "2020", openJobs: 5, rating: 4.6, reviews: 89 },
  { id: "c3", name: "DesignHive", logo: "🎨", industry: "Design", size: "50-200", location: "London, UK", website: "designhive.co", description: "Creative agency specializing in UI/UX design and brand identity.", founded: "2018", openJobs: 3, rating: 4.7, reviews: 156 },
  { id: "c4", name: "CloudBase", logo: "☁️", industry: "Cloud", size: "200-500", location: "Berlin, DE", website: "cloudbase.io", description: "Cloud infrastructure provider helping businesses scale globally.", founded: "2016", openJobs: 8, rating: 4.5, reviews: 312 },
  { id: "c5", name: "DataPro", logo: "📊", industry: "Data & AI", size: "100-200", location: "Remote", website: "datapro.ai", description: "AI-powered data analytics platform for modern businesses.", founded: "2019", openJobs: 6, rating: 4.9, reviews: 178 },
  { id: "c6", name: "GrowFast", logo: "📈", industry: "Marketing", size: "50-100", location: "Dubai, UAE", website: "growfast.co", description: "Performance marketing agency helping startups scale from 0 to 1M users.", founded: "2017", openJobs: 4, rating: 4.4, reviews: 92 },
];

export const jobs: Job[] = [
  {
    id: "j1", title: "Senior Full Stack Developer", company: "TechCorp Inc.", companyLogo: "🏢", companyId: "c1",
    location: "San Francisco, US", type: "Full-time", workMode: "Hybrid", salary: "$90k–$130k", salaryMin: 90000, salaryMax: 130000,
    experience: "3-5 years", category: "Engineering", featured: true, applicants: 47, status: "active",
    postedAt: "2024-11-20", deadline: "2024-12-20",
    description: "We're looking for a passionate Senior Full Stack Developer to join our growing engineering team. You'll work on exciting products used by millions of users worldwide.",
    requirements: ["5+ years of experience with React and Node.js", "Strong TypeScript skills", "Experience with PostgreSQL or MongoDB", "Knowledge of CI/CD pipelines", "Excellent communication skills"],
    responsibilities: ["Lead development of new features", "Mentor junior developers", "Collaborate with product and design teams", "Review code and maintain standards", "Participate in architecture decisions"],
    benefits: ["Competitive salary", "Health insurance", "Remote work options", "Learning budget $2000/year", "Stock options"],
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "j2", title: "React Frontend Engineer", company: "StartupLab", companyLogo: "🚀", companyId: "c2",
    location: "New York, US", type: "Remote", workMode: "Remote", salary: "$70k–$100k", salaryMin: 70000, salaryMax: 100000,
    experience: "2-3 years", category: "Engineering", featured: false, applicants: 23, status: "active",
    postedAt: "2024-11-22", deadline: "2024-12-22",
    description: "Join our small but mighty engineering team building the future of project management. You'll have huge impact and ownership over what you build.",
    requirements: ["3+ years React experience", "TypeScript proficiency", "Experience with state management", "Understanding of performance optimization"],
    responsibilities: ["Build responsive UI components", "Implement new product features", "Optimize performance", "Write unit and integration tests"],
    benefits: ["Fully remote", "Flexible hours", "Equity package", "Home office budget"],
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux"],
  },
  {
    id: "j3", title: "UI/UX Designer", company: "DesignHive", companyLogo: "🎨", companyId: "c3",
    location: "London, UK", type: "Full-time", workMode: "Onsite", salary: "$60k–$85k", salaryMin: 60000, salaryMax: 85000,
    experience: "2-4 years", category: "Design", featured: true, applicants: 61, status: "active",
    postedAt: "2024-11-18", deadline: "2024-12-18",
    description: "We need a talented UI/UX designer to help create beautiful and intuitive digital experiences for our global clients.",
    requirements: ["Strong Figma skills", "Portfolio of web/mobile projects", "Understanding of design systems", "User research experience"],
    responsibilities: ["Create wireframes and prototypes", "Conduct user research", "Build and maintain design system", "Collaborate with developers"],
    benefits: ["Creative environment", "International clients", "Regular workshops", "Flexible hours"],
    skills: ["Figma", "UI/UX", "Prototyping", "Design Systems", "User Research"],
  },
  {
    id: "j4", title: "Backend Engineer (Node.js)", company: "CloudBase", companyLogo: "☁️", companyId: "c4",
    location: "Berlin, DE", type: "Full-time", workMode: "Hybrid", salary: "$75k–$110k", salaryMin: 75000, salaryMax: 110000,
    experience: "3-5 years", category: "Engineering", featured: false, applicants: 38, status: "active",
    postedAt: "2024-11-15", deadline: "2024-12-15",
    description: "Build scalable cloud infrastructure APIs used by thousands of businesses. You'll work on challenging distributed systems problems.",
    requirements: ["Strong Node.js and Express", "Database design experience", "Docker and Kubernetes knowledge", "API design best practices"],
    responsibilities: ["Design and build REST APIs", "Optimize database queries", "Implement security best practices", "Write technical documentation"],
    benefits: ["Relocation assistance", "German lessons", "Top-tier equipment", "Annual bonus"],
    skills: ["Node.js", "Express", "PostgreSQL", "Docker", "Kubernetes", "Redis"],
  },
  {
    id: "j5", title: "Data Scientist", company: "DataPro", companyLogo: "📊", companyId: "c5",
    location: "Remote", type: "Remote", workMode: "Remote", salary: "$95k–$130k", salaryMin: 95000, salaryMax: 130000,
    experience: "3-5 years", category: "Data Science", featured: true, applicants: 29, status: "active",
    postedAt: "2024-11-21", deadline: "2024-12-21",
    description: "Use cutting-edge ML and AI to solve real business problems for our enterprise clients. Work with massive datasets and cutting-edge technology.",
    requirements: ["Python and ML libraries", "Statistics and data analysis", "Experience with TensorFlow or PyTorch", "SQL proficiency"],
    responsibilities: ["Build ML models", "Analyze large datasets", "Create data visualizations", "Present insights to stakeholders"],
    benefits: ["Top salary in industry", "GPU cloud credits", "Conference budget", "Research time"],
    skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Data Analysis"],
  },
  {
    id: "j6", title: "Growth Marketing Manager", company: "GrowFast", companyLogo: "📈", companyId: "c6",
    location: "Dubai, UAE", type: "Full-time", workMode: "Hybrid", salary: "$65k–$90k", salaryMin: 65000, salaryMax: 90000,
    experience: "2-4 years", category: "Marketing", featured: false, applicants: 54, status: "active",
    postedAt: "2024-11-19", deadline: "2024-12-19",
    description: "Drive user acquisition and growth for our portfolio of startup clients. You'll own the full marketing funnel.",
    requirements: ["Performance marketing experience", "Google and Meta Ads expertise", "Analytics and data-driven mindset", "SEO/SEM knowledge"],
    responsibilities: ["Manage paid campaigns", "Optimize conversion funnels", "Report on KPIs", "Build growth experiments"],
    benefits: ["Performance bonuses", "Travel opportunities", "Startup equity", "Training budget"],
    skills: ["Google Ads", "Meta Ads", "SEO", "Analytics", "Content Marketing"],
  },
  {
    id: "j7", title: "DevOps Engineer", company: "TechCorp Inc.", companyLogo: "🏢", companyId: "c1",
    location: "Remote", type: "Remote", workMode: "Remote", salary: "$85k–$120k", salaryMin: 85000, salaryMax: 120000,
    experience: "3-5 years", category: "Engineering", featured: false, applicants: 19, status: "active",
    postedAt: "2024-11-23", deadline: "2024-12-23",
    description: "Build and maintain our cloud infrastructure. You'll help us scale to handle millions of requests per day.",
    requirements: ["AWS or GCP experience", "Kubernetes and Docker", "CI/CD pipeline experience", "Infrastructure as Code"],
    responsibilities: ["Manage cloud infrastructure", "Build deployment pipelines", "Monitor system health", "Improve reliability"],
    benefits: ["Fully remote", "Top-tier salary", "AWS certification support", "On-call allowance"],
    skills: ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD"],
  },
  {
    id: "j8", title: "Frontend Intern", company: "StartupLab", companyLogo: "🚀", companyId: "c2",
    location: "New York, US", type: "Internship", workMode: "Remote", salary: "$25/hr", salaryMin: 25, salaryMax: 35,
    experience: "0-1 years", category: "Engineering", featured: false, applicants: 112, status: "active",
    postedAt: "2024-11-24", deadline: "2024-12-10",
    description: "Great opportunity for fresh graduates or students to gain real-world experience building a production SaaS product.",
    requirements: ["Basic React knowledge", "HTML, CSS, JavaScript", "Eagerness to learn", "Good communication"],
    responsibilities: ["Build UI components", "Fix bugs", "Write documentation", "Participate in code reviews"],
    benefits: ["Mentorship", "Potential full-time offer", "Flexible schedule", "Remote work"],
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
];

export const mockApplications: Application[] = [
  { id: "a1", jobId: "j1", jobTitle: "Senior Full Stack Developer", company: "TechCorp Inc.", seekerId: "s1", seekerName: "Aqsa Tabassum", seekerEmail: "aqsa@email.com", appliedAt: "2024-11-22", status: "Shortlisted", coverLetter: "I am very excited about this opportunity..." },
  { id: "a2", jobId: "j2", jobTitle: "React Frontend Engineer", company: "StartupLab", seekerId: "s1", seekerName: "Aqsa Tabassum", seekerEmail: "aqsa@email.com", appliedAt: "2024-11-23", status: "Reviewing", coverLetter: "I believe my experience aligns perfectly..." },
  { id: "a3", jobId: "j5", jobTitle: "Data Scientist", company: "DataPro", seekerId: "s1", seekerName: "Aqsa Tabassum", seekerEmail: "aqsa@email.com", appliedAt: "2024-11-24", status: "Pending", coverLetter: "I am passionate about data science..." },
];

export const getJobById = (id: string) => jobs.find(j => j.id === id);
export const getCompanyById = (id: string) => companies.find(c => c.id === id);
export const getJobsByCompany = (companyId: string) => jobs.filter(j => j.companyId === companyId);
export const categories = ["All", "Engineering", "Design", "Marketing", "Data Science", "Product", "Sales"];
export const jobTypes = ["All Types", "Full-time", "Remote", "Part-time", "Contract", "Internship"];
export const workModes = ["All", "Remote", "Onsite", "Hybrid"];
