# SkillBridge Platform (v2.0)

SkillBridge is an AI-powered platform designed to bridge the gap between academic learning and industry requirements. This version is built with a modern **Next.js** frontend and a **NestJS** backend.

## 🚀 Technology Stack
- **Frontend:** Next.js (App Router), Tailwind CSS, Lucide Icons, Glassmorphism UI.
- **Backend:** Node.js (NestJS), TypeScript.

## 📁 Project Structure
- **/frontend**: Next.js application (Port: 3000)
- **/backend**: NestJS API (Port: 8080)

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### 3. Backend Setup
```bash
cd backend
npm install
npm run start:dev
```
Access the API at `http://localhost:8080/resumes/analyze`, `http://localhost:8080/tasks`, etc.

## ✨ Features Implemented
- [x] **Premium UI/UX:** High-fidelity glassmorphism design with sleek animations.
- [x] **AI Resume Simulation:** Mock engine to identify skill gaps based on job roles.
- [x] **Personalized Roadmaps:** Automated generation of learning paths with resources.
- [x] **Startup Micro-Tasks:** Explore mini-projects from startups to gain practical experience.
- [x] **CORS Enabled:** Seamless communication between frontend and backend.

## 🔮 Future Enhancements
- [ ] Real AI Integration (OpenAI/Gemini for LLM analysis).
- [ ] PDF parsing for resumes (using `pdf-parse` or similar).
- [ ] Database integration (PostgreSQL with TypeORM/Prisma).
- [ ] Full Authentication flow (JWT/Passport).
