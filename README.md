# TalentBridge — Job Portal System

Dual-sided job marketplace connecting employers and job seekers. Built with React, Node.js, Express, and MongoDB.

## Features
- Role-based auth (Employer / Job Seeker)
- Advanced job search & filters
- Resume upload with Multer
- Application status tracking
- Employer applicant management
- Email notifications

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT
- **File Upload:** Multer
- **Deploy:** Vercel + Railway

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables
Create a `.env.local` file:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

## Deploy to Vercel
```bash
npm i -g vercel
vercel
```

---
Built by **Aqsa Tabassum** — Full Stack Developer
