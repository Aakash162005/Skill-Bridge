'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap, Search, Filter, Code2, Database,
    LayoutTemplate, X, CheckCircle2, PlaySquare, Code,
    ExternalLink, ChevronRight, Play, Check, BriefcaseBusiness
} from 'lucide-react';

const PROJECTS = [
    {
        id: 1,
        title: 'REST API for E-commerce',
        description: 'Build robust backend APIs for product management, shopping carts, and user accounts.',
        difficulty: 'Intermediate',
        skills: ['Spring Boot', 'REST API'],
        color: 'indigo',
        fullDescription: 'A complete backend solution for an e-commerce platform. You will build RESTful endpoints to manage products, handle user authentication, and process shopping cart operations.',
        features: ['User Authentication (JWT)', 'Product CRUD Operations', 'Cart Management', 'Order Processing'],
        steps: ['Setup Spring Boot Project', 'Configure Database & Entities', 'Create REST Controllers', 'Implement Security', 'Test with Postman'],
        tools: ['Java', 'Spring Boot', 'MySQL', 'Postman'],
        resources: [
            { type: 'youtube', label: 'Building E-commerce API', link: '#' },
            { type: 'github', label: 'Reference Architecture', link: '#' }
        ]
    },
    {
        id: 2,
        title: 'Student Management System',
        description: 'A monolithic application handling student records, grades, and administrative tasks.',
        difficulty: 'Beginner',
        skills: ['Java', 'MySQL'],
        color: 'emerald',
        fullDescription: 'The perfect beginner project to master CRUD operations. You will build a system capable of adding, updating, viewing, and deleting student records connecting directly to a database.',
        features: ['Student Enrollment', 'Grade Tracking', 'Attendance Management', 'Admin Dashboard Setup'],
        steps: ['Design Database Schema', 'Create Java Models (POJOs)', 'Build Data Access Object (DAO)', 'Create Basic UI/Console', 'Connect JDBC'],
        tools: ['Java Core', 'MySQL', 'JDBC'],
        resources: [
            { type: 'youtube', label: 'JDBC Full Course', link: '#' },
            { type: 'doc', label: 'MySQL Best Practices', link: '#' }
        ]
    },
    {
        id: 3,
        title: 'Login Authentication System',
        description: 'Create a secure login and signup system using industry standard encryption.',
        difficulty: 'Intermediate',
        skills: ['Spring Boot', 'Security'],
        color: 'rose',
        fullDescription: 'Learn exactly how modern applications handle passwords and user sessions. You will implement Spring Security to hash passwords and generate JWT tokens.',
        features: ['User Registration', 'Password Encryption (BCrypt)', 'Login / Logout', 'Role-based Access'],
        steps: ['Setup Security Config', 'Implement UserDetailsService', 'Configure JWT Filter', 'Build Auth Controller'],
        tools: ['Spring Security', 'JWT', 'PostgreSQL'],
        resources: [
            { type: 'github', label: 'Auth Boilerplate Code', link: '#' },
            { type: 'doc', label: 'Spring Security Docs', link: '#' }
        ]
    }
];

export default function ProjectsPage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

    const [scannedData, setScannedData] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('skillbridge_user');
        if (storedUser) {
            try {
                const parsedNode = JSON.parse(storedUser);
                if (parsedNode && parsedNode.name) {
                    const capitalized = parsedNode.name.charAt(0).toUpperCase() + parsedNode.name.slice(1);
                    setUserName(capitalized);
                    setUserInitial(capitalized.charAt(0));
                }
            } catch (e) { }
        }

        const storedScanned = localStorage.getItem('skillbridge_scanned_skills');
        if (storedScanned) {
            try {
                setScannedData(JSON.parse(storedScanned));
            } catch (e) { }
        }
    }, []);

    const projects = scannedData?.projects || [];

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter((p: any) => p.difficulty === activeFilter || (p.skills && p.skills.includes(activeFilter)));

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden relative">

            {/* 🧭 Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

                {/* 🔝 Top Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-2">
                        <Code2 className="text-indigo-600 hidden sm:block" size={24} />
                        <span className="font-extrabold text-slate-800 text-lg">Project Sandbox</span>
                    </div>
                    <div className="flex items-center gap-3 pl-4 cursor-pointer group">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                            {userInitial}
                        </div>
                        <span className="font-semibold text-sm text-slate-600 group-hover:text-indigo-600 transition-colors hidden sm:block">{userName}</span>
                    </div>
                </header>

                {/* 🗂 Main Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-10 z-0 pb-24 relative">

                    <div className="absolute top-10 right-20 w-[500px] h-[500px] rounded-full bg-amber-100/20 blur-[120px] pointer-events-none -z-10" />

                    <div className="max-w-6xl mx-auto">

                        {/* 🧭 1. Page Header */}
                        <div className="mb-10">
                            <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Recommended Projects</h1>
                            <p className="text-slate-500 text-lg font-medium">Build these projects to practice your missing skills and bridge the gap.</p>
                        </div>

                        {/* 🎯 2. Filter Section */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                            <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-wider text-xs px-2">
                                <Filter size={16} /> Filters
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['All', 'Beginner', 'Intermediate', 'Advanced', 'Spring Boot', 'Java'].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setActiveFilter(f)}
                                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeFilter === f
                                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                                            }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProjects.map((project: any, idx: number) => (
                                <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col group overflow-hidden">

                                    {/* Card Header Pattern */}
                                    <div className={`h-24 bg-gradient-to-br w-full relative overflow-hidden ${idx % 3 === 0 ? 'from-indigo-500 to-indigo-700' :
                                        idx % 3 === 1 ? 'from-emerald-400 to-emerald-600' :
                                            'from-rose-400 to-rose-600'
                                        }`}>
                                        <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
                                        <div className="absolute -left-6 -bottom-6 w-16 h-16 bg-black/10 rounded-full blur-lg" />
                                        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-sm uppercase tracking-widest">
                                            <LayoutTemplate size={12} /> {project.difficulty || 'Intermediate'}
                                        </div>
                                    </div>

                                    {/* Card Body */}
                                    <div className="p-6 flex-1 flex flex-col">
                                        <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                                            {project.title}
                                        </h3>
                                        <p className="text-slate-500 font-medium text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
                                            {project.description}
                                        </p>

                                        <div className="space-y-4 pt-4 border-t border-slate-50">
                                            <button
                                                onClick={() => setSelectedProject(project)}
                                                className="w-full py-3 bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-bold rounded-xl border border-slate-200 hover:border-indigo-200 transition-all flex items-center justify-center gap-2"
                                            >
                                                View Project Scope <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {filteredProjects.length === 0 && (
                                <div className="col-span-full py-20 text-center">
                                    <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-4">
                                        <BriefcaseBusiness size={32} className="text-slate-300" />
                                    </div>
                                    <p className="text-slate-500 font-bold">No projects found. Try scanning your resume first!</p>
                                </div>
                            )}
                        </div>

                    </div>
                </main>
            </div>

            {/* 📖 4. Project Details Section (Modal Overlay) */}
            {selectedProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 shadow-2xl">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setSelectedProject(null)} />

                    <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">

                        {/* Modal Header */}
                        <div className={`p-8 bg-gradient-to-r text-white flex justify-between items-start ${selectedProject.color === 'indigo' ? 'from-indigo-600 to-indigo-800' :
                            selectedProject.color === 'emerald' ? 'from-emerald-500 to-emerald-700' :
                                'from-rose-500 to-rose-700'
                            }`}>
                            <div>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/20">
                                        {selectedProject.difficulty} Project
                                    </span>
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">{selectedProject.title}</h2>
                                <p className="text-white/80 font-medium max-w-2xl">{selectedProject.description}</p>
                            </div>
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors shrink-0"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body Scrollable */}
                        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                                {/* Left Column (Details) */}
                                <div className="lg:col-span-2 space-y-8">

                                    {/* Scope */}
                                    <div>
                                        <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-3">
                                            <Target className="text-indigo-500" size={20} /> Project Scope
                                        </h3>
                                        <p className="text-slate-600 font-medium leading-relaxed bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                                            {selectedProject.fullDescription}
                                        </p>
                                    </div>

                                    {/* Features */}
                                    <div>
                                        <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-3">
                                            <LayoutTemplate className="text-emerald-500" size={20} /> Core Features
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {selectedProject.features.map((opt, i) => (
                                                <div key={i} className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
                                                    <CheckCircle2 size={18} className="text-emerald-500" />
                                                    <span className="font-semibold text-slate-700 text-sm">{opt}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Steps */}
                                    <div>
                                        <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-2 mb-4">
                                            <Map className="text-amber-500" size={20} /> Steps to Build
                                        </h3>
                                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                                            <div className="space-y-6">
                                                {selectedProject.steps.map((step, idx) => (
                                                    <div key={idx} className="flex items-start gap-4">
                                                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center shrink-0 border border-slate-200">
                                                            {idx + 1}
                                                        </div>
                                                        <div className="pt-1 text-slate-700 font-semibold">{step}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                {/* Right Column (Meta & Resources) */}
                                <div className="space-y-6">

                                    {/* Skill Mapping */}
                                    <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5">
                                        <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                                            <Zap size={16} className="text-indigo-500" /> Missing Skills Target
                                        </h4>
                                        <p className="text-xs text-indigo-700/80 font-medium mb-3">This project specifically targets your missing skills:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.skills.map(s => (
                                                <span key={s} className="px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 rounded-lg shadow-sm">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Tech Stack */}
                                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                                            <Code2 size={16} className="text-slate-400" /> Tech Stack Tools
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.tools.map(s => (
                                                <span key={s} className="px-2.5 py-1 text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-md">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* 📚 5. Resources Section */}
                                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-sm uppercase tracking-wider">
                                            <Database size={16} className="text-slate-400" /> Learning Resources
                                        </h4>
                                        <div className="space-y-3">
                                            {selectedProject.resources.map((res, i) => (
                                                <a key={i} href={res.link} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-sky-50 rounded-xl transition-all group">
                                                    {res.type === 'youtube' && <PlaySquare size={18} className="text-rose-500" />}
                                                    {res.type === 'github' && <Code size={18} className="text-slate-700" />}
                                                    {res.type === 'doc' && <ExternalLink size={18} className="text-sky-500" />}
                                                    <span className="font-bold text-slate-700 text-sm group-hover:text-sky-700">{res.label}</span>
                                                </a>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* 🔘 7. Action Buttons Footer */}
                        <div className="p-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-end gap-3 rounded-b-[2rem]">
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="w-full sm:w-auto px-6 py-3.5 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-colors"
                            >
                                Go Back
                            </button>
                            <button className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl border border-slate-200 flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
                                <Check size={18} /> Mark Completed
                            </button>
                            <button className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
                                <Play size={18} /> Start Project
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

// Reusable Sidebar Component
function SidebarItem({ icon, label, active = false, isDanger = false, href = "#" }: { icon: React.ReactNode, label: string, active?: boolean, isDanger?: boolean, href?: string }) {
    let baseClasses = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer font-semibold text-sm w-full";
    if (active) {
        baseClasses += " bg-indigo-50/80 text-indigo-700 border border-indigo-100 shadow-sm";
    } else if (isDanger) {
        baseClasses += " text-rose-500 hover:bg-rose-50 hover:text-rose-600";
    } else {
        baseClasses += " text-slate-500 hover:bg-slate-100 hover:text-slate-800";
    }

    return (
        <a href={href} className={baseClasses}>
            {icon}
            <span>{label}</span>
        </a>
    );
}
