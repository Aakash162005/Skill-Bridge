import { Injectable, OnModuleInit } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class ResumesService implements OnModuleInit {
    private gemini: GoogleGenerativeAI;
    private model: any;

    onModuleInit() {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.warn('⚠️  GEMINI_API_KEY is missing! Fallback mode will activate.');
        } else {
            console.log('✅ Google Gemini API Key loaded successfully.');
        }
        this.gemini = new GoogleGenerativeAI(apiKey || '');
        this.model = this.gemini.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }

    async analyze(content: string, jobRole?: string) {
        try {
            console.log('🚀 Sending resume to Gemini for Expert Analysis...');

            const prompt = `Act as an expert career advisor and technical industry recruiter with 10+ years of experience.

Analyze the following resume deeply and compare it with current 2024-2025 industry standards for software roles.
Be realistic, practical, and highly specific. Avoid generic or textbook answers.

Your task:
1. Identify the BEST matching job role/domain for this candidate (e.g. "Frontend Developer", "Data Scientist", "DevOps Engineer", "Mobile Developer", "Cybersecurity Analyst", etc.).
2. Extract ALL skills clearly mentioned or implied in the resume.
3. List the CRUCIAL missing skills required by the industry for that role TODAY.
4. List 6-8 SUGGESTED NEXT SKILLS the candidate should learn to advance in their domain (prioritized by impact and demand).
5. Write an honest 2-3 line industry gap summary.
6. Provide a practical step-by-step learning roadmap (at least 5 steps). 
   For EACH step, include:
   - A clear title
   - A brief description
   - A suggested time frame (e.g. "Week 1-2")
   - A list of 2-3 specific high-quality resource/course suggestions (YouTube, Coursera, Udemy, or Official Docs).
7. Suggest 2-3 specific real-world project ideas that will greatly improve this candidate's profile.

Return ONLY a raw JSON object with NO markdown, NO backticks, NO explanation. Just the JSON:
{
  "role": "Specific Job Role Title",
  "domain": "Short domain label e.g. Frontend, Backend, Data Science, DevOps, Mobile, Cybersecurity",
  "skills": ["skill1", "skill2", "skill3"],
  "missing_skills": ["missing1", "missing2", "missing3"],
  "suggested_skills": ["suggested1", "suggested2", "suggested3", "suggested4", "suggested5", "suggested6"],
  "industry_gap": "Honest 2-3 line explanation of the gap",
  "roadmap": [
    {
      "step": 1,
      "title": "Title of step",
      "topic": "Specific Topic",
      "description": "Brief description",
      "time": "Week X-Y",
      "resources": [
        {"type": "youtube | course | doc", "label": "Full name of resource", "link": "https://..."}
      ]
    }
  ],
  "projects": ["Project 1: brief description", "Project 2: brief description"]
}

Resume Text:
${content}`;

            const result = await this.model.generateContent(prompt);
            const responseText = result.response.text();
            console.log('✅ Gemini raw response (first 300 chars):', responseText.substring(0, 300));

            // Clean any accidental markdown fences
            const cleaned = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
            const parsed = JSON.parse(cleaned);
            return parsed;

        } catch (error) {
            console.error('❌ Gemini API Error:', error?.message || error);
            return this.fallbackAnalysis(content, jobRole || '');
        }
    }

    async chat(message: string, history: any[] = []) {
        try {
            console.log('💬 Sending chat message to Gemini...');

            // Build conversation context
            const historyText = history
                .map((h: any) => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`)
                .join('\n');

            const prompt = `You are an expert career counselor and AI assistant for the SkillBridge platform.
Help students improve their career, resume, and technical skills. Be direct, practical, and encouraging.
Keep responses concise (under 150 words).

${historyText ? `Previous conversation:\n${historyText}\n` : ''}
User: ${message}
Assistant:`;

            const result = await this.model.generateContent(prompt);
            const reply = result.response.text();

            return { reply };
        } catch (error) {
            console.error('❌ Gemini Chat Error:', error?.message || error);

            let fallbackReply = 'I\'m having connectivity issues right now. Please try again in a moment!';
            const lowerMsg = message.toLowerCase();
            if (lowerMsg.includes('skill') || lowerMsg.includes('learn')) {
                fallbackReply = 'Focus on mastering one stack deeply — for web, try React + Node.js + PostgreSQL. For data, try Python + Pandas + SQL. Consistency beats breadth!';
            } else if (lowerMsg.includes('resume') || lowerMsg.includes('cv')) {
                fallbackReply = 'Quantify your achievements! Instead of "worked on projects", write "Built a React app that reduced load time by 30%". Numbers stand out to recruiters.';
            } else if (lowerMsg.includes('job') || lowerMsg.includes('interview')) {
                fallbackReply = 'For software interviews: practice DSA (LeetCode Medium), study system design basics, and prepare 2-3 strong project stories using the STAR method.';
            }

            return { reply: fallbackReply };
        }
    }

    private fallbackAnalysis(content: string, jobRole: string) {
        const text = content.toLowerCase();
        let detectedRole = jobRole || 'Software Engineer';
        let domain = 'General';
        let skills: string[] = [];
        let missing: string[] = [];
        let suggested: string[] = [];
        let gap = 'Candidate shows foundational knowledge but needs more specialized industry tools.';
        let roadmap: any[] = [];
        let projects: string[] = [];

        if (text.includes('react') || text.includes('frontend') || text.includes('javascript') || text.includes('html')) {
            detectedRole = 'Frontend Developer';
            domain = 'Frontend';
            skills = ['HTML', 'CSS', 'JavaScript', ...(['React', 'Tailwind', 'Next.js'].filter(s => text.includes(s.toLowerCase())))];
            missing = ['TypeScript', 'Testing (Jest/Cypress)', 'Web Performance Optimization', 'CI/CD'].filter(s => !text.includes(s.toLowerCase()));
            suggested = ['TypeScript', 'Next.js App Router', 'Zustand / Redux Toolkit', 'Storybook', 'Playwright E2E Tests', 'Web Vitals Optimization', 'GraphQL', 'PWA Concepts'];
            gap = 'Candidate has solid web fundamentals. However, modern frontend roles increasingly demand TypeScript, automated testing, and deployment pipelines — all of which are absent from the current profile.';
            roadmap = [
                { step: 1, title: 'Master TypeScript', topic: 'TypeScript Core', description: 'Deep dive into types, interfaces, generics, and React integration.', time: 'Week 1-2', resources: [{ type: 'youtube', label: 'TypeScript Tutorial by Jack Herrington', link: '#' }] },
                { step: 2, title: 'Next.js 15+', topic: 'App Router', description: 'Server Components, Suspense, and Data Fetching patterns.', time: 'Week 3-4', resources: [{ type: 'doc', label: 'Official Next.js Docs', link: '#' }] },
                { step: 3, title: 'Advanced State', topic: 'Zustand & React Query', description: 'Efficient client state and server state synchronization.', time: 'Week 5', resources: [{ type: 'course', label: 'TanStack Query Course', link: '#' }] },
                { step: 4, title: 'Quality Assurance', topic: 'Testing & CI/CD', description: 'Unit testing with Vitest and E2E with Playwright.', time: 'Week 6-7', resources: [{ type: 'youtube', label: 'Playwright Crash Course', link: '#' }] },
                { step: 5, title: 'Deployment', topic: 'Vercel & Analytics', description: 'Optimizing LCP/FID/CLS and deploying to production.', time: 'Week 8', resources: [{ type: 'doc', label: 'Vercel Performance Guide', link: '#' }] }
            ];
            projects = ['Project 1: Build a multi-tenant SaaS dashboard with Next.js, TypeScript, and a REST API', 'Project 2: Develop a well-tested open-source UI component library'];
        } else if (text.includes('java') || text.includes('spring') || text.includes('backend') || text.includes('node')) {
            detectedRole = 'Backend Developer';
            domain = 'Backend';
            skills = ['Java', 'SQL', ...(['Spring Boot', 'Microservices', 'Hibernate', 'REST API', 'Node.js', 'Express'].filter(s => text.includes(s.toLowerCase())))];
            missing = ['Docker', 'Kubernetes', 'Kafka', 'System Design', 'Cloud (AWS/GCP)'].filter(s => !text.includes(s.toLowerCase()));
            suggested = ['Docker & Docker Compose', 'Kubernetes Basics', 'Apache Kafka', 'Redis Caching', 'System Design Patterns', 'AWS / GCP Fundamentals', 'GraphQL APIs', 'gRPC'];
            gap = 'Strong backend foundations visible. However, industry now expects containerization (Docker/K8s), event-driven architecture (Kafka), and cloud deployment experience for mid-to-senior backend roles.';
            roadmap = [
                { step: 1, title: 'Infrastructure', topic: 'Docker & Microservices', description: 'Containerize apps and manage them with Docker Compose.', time: 'Week 1-2', resources: [{ type: 'youtube', label: 'Docker for Beginners', link: '#' }] },
                { step: 2, title: 'Event-Driven', topic: 'Apache Kafka', description: 'Build asynchronous, decoupled messaging pipelines.', time: 'Week 3-4', resources: [{ type: 'course', label: 'Kafka for Mid-Senior Devs', link: '#' }] },
                { step: 3, title: 'Caching', topic: 'Redis', description: 'Implement distributed session management and read-through caching.', time: 'Week 5', resources: [{ type: 'doc', label: 'Redis University', link: '#' }] },
                { step: 4, title: 'Architecture', topic: 'System Design', description: 'High availability, scalability, and load balancing principles.', time: 'Week 6-7', resources: [{ type: 'youtube', label: 'System Design Interview Prep', link: '#' }] },
                { step: 5, title: 'Cloud Mastery', topic: 'AWS/GCP Deployment', description: 'Deploy microservices to EKS or GKE with CI/CD.', time: 'Week 8', resources: [{ type: 'doc', label: 'AWS EKS Guide', link: '#' }] }
            ];
            projects = ['Project 1: Build a distributed order management system with Spring Boot + Kafka + Docker', 'Project 2: Create a scalable REST API with rate limiting, JWT auth, and Kubernetes deployment'];
        } else {
            // General Fallback
            detectedRole = 'Software Engineer';
            domain = 'General';
            skills = ['Git', 'SQL', 'Python', 'Programming Fundamentals'];
            missing = ['Modern Frameworks', 'Cloud Platforms', 'CI/CD Pipelines', 'System Design'];
            suggested = ['Pick a Specialization', 'REST API Design', 'Cloud Fundamentals', 'Docker Basics', 'System Design Basics'];
            gap = 'Foundational skills observed. You need to pick a vertical (Web, Data, or Infrastructure) and build end-to-end projects within it.';
            roadmap = [
                { step: 1, title: 'Direction', topic: 'Pick a Vertical', description: 'Choose between Frontend, Backend, or Data Science path.', time: 'Week 1', resources: [{ type: 'youtube', label: '2025 Tech Roadmap', link: '#' }] },
                { step: 2, title: 'Tooling', topic: 'Advanced Git & Shell', description: 'Master the command line and team collaboration workflows.', time: 'Week 2', resources: [{ type: 'doc', label: 'Git Documentation', link: '#' }] },
                { step: 3, title: 'Stack Mastery', topic: 'Pick a Framework', description: 'Deep dive into React, Spring Boot, or Django.', time: 'Week 3-5', resources: [{ type: 'course', label: 'Full Stack Academy', link: '#' }] },
                { step: 4, title: 'Cloud Essentials', topic: 'AWS/GCP Basics', description: 'Learn how to host and scale your applications.', time: 'Week 6-7', resources: [{ type: 'youtube', label: 'Cloud Practitioner Prep', link: '#' }] },
                { step: 5, title: 'Capstone', topic: 'End-to-End Project', description: 'Build and deploy a complex application solve a real problem.', time: 'Week 8', resources: [{ type: 'doc', label: 'Project Ideas Repo', link: '#' }] }
            ];
            projects = ['Project 1: Full-stack portfolio app with login, CRUD, and cloud deployment', 'Project 2: Open-source CLI tool solving a real problem'];
        }

        return {
            role: detectedRole,
            domain,
            skills: [...new Set(skills)],
            missing_skills: missing,
            suggested_skills: suggested,
            industry_gap: gap,
            roadmap,
            projects,
        };
    }
}
