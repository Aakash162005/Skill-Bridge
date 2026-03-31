'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap, Edit3, Mail, CheckCircle2, Shield,
    Sparkles, Code2, Database, LayoutTemplate, BriefcaseBusiness,
    Award, FileText, MonitorCheck
} from 'lucide-react';

// Mock Data for the Profile explicitly focusing on Resume Skills and Completed Tasks
const SCANNED_SKILLS = [
    { name: 'Java', type: 'Core Language', level: 'Advanced' },
    { name: 'Spring Boot', type: 'Framework', level: 'Intermediate' },
    { name: 'MySQL', type: 'Database', level: 'Intermediate' },
    { name: 'REST APIs', type: 'Architecture', level: 'Advanced' },
    { name: 'JavaScript', type: 'Language', level: 'Beginner' },
    { name: 'Git & GitHub', type: 'DevOps', level: 'Intermediate' }
];

const COMPLETED_TASKS = [
    {
        id: 1,
        title: 'Design RESTful Employee API',
        company: 'FinTech Startup Inc.',
        date: 'March 15, 2026',
        verifiedSkills: ['Spring Boot', 'REST APIs', 'Java'],
        type: 'Backend Engineering',
        color: 'indigo'
    },
    {
        id: 2,
        title: 'Database Schema Optimization',
        company: 'Logistics AI',
        date: 'March 22, 2026',
        verifiedSkills: ['MySQL', 'Database Design'],
        type: 'Data Architecture',
        color: 'emerald'
    },
    {
        id: 3,
        title: 'Fix Authentication Bug',
        company: 'MetricDash',
        date: 'March 28, 2026',
        verifiedSkills: ['Java', 'Security'],
        type: 'Bug Fix / Cybersecurity',
        color: 'rose'
    }
];

export default function ProfilePage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');
    const [email, setEmail] = useState('aakash@example.com');
    const [role, setRole] = useState('Student');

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
                if (parsedNode && parsedNode.email) setEmail(parsedNode.email);
                if (parsedNode && parsedNode.role) {
                    const capitalizedRole = parsedNode.role.charAt(0).toUpperCase() + parsedNode.role.slice(1);
                    setRole(capitalizedRole);
                }
            } catch (e) { }
        }
    }, []);

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden relative">

            {/* 🧭 Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

                {/* 🔝 Top Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-2 text-slate-400 font-semibold text-sm">
                        Verified Professional Identity
                    </div>

                    <div className="flex items-center gap-3 pl-4 cursor-pointer group">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                            {userInitial}
                        </div>
                        <span className="font-semibold text-sm text-slate-600 group-hover:text-indigo-600 transition-colors hidden sm:block">{userName}</span>
                    </div>
                </header>

                {/* 🗂 Main Scrollable Content */}
                <main className="flex-1 overflow-y-auto z-0 pb-24 relative bg-slate-50/50">

                    {/* Cover Banner */}
                    <div className="h-40 w-full bg-slate-900 relative flex items-center overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
                        <div className="absolute -bottom-24 right-20 w-64 h-64 bg-indigo-500/20 blur-[80px] rounded-full point-events-none" />
                    </div>

                    <div className="max-w-6xl mx-auto px-6 lg:px-10 -mt-16 relative z-10">

                        {/* Profile Header Block */}
                        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start mb-10">

                            <div className="relative group shrink-0">
                                <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold text-4xl shadow-lg border-4 border-white transform rotate-3 transition-transform hover:rotate-0">
                                    {userInitial}
                                </div>
                            </div>

                            <div className="flex-1 text-center md:text-left flex flex-col justify-center">
                                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{userName}</h1>
                                <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mt-1 mb-4">{role} | Target: Software Engineer</p>

                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                    <span className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                                        <Mail size={14} className="text-slate-400" /> {email}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 shadow-sm">
                                        <Shield size={14} className="text-emerald-500" /> Resume Verified
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 shrink-0">
                                <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-indigo-100 text-indigo-600 flex items-center justify-center font-extrabold text-xl">
                                        {COMPLETED_TASKS.length}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Completed</p>
                                        <p className="font-extrabold text-indigo-900 leading-tight">Internship Tasks</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Core Grid: Scanned Skills (Left) vs Completed Tasks (Right) */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                            {/* 🧩 Left Column: AI Scanned Resume Skills */}
                            <div className="lg:col-span-5 space-y-6">

                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-extrabold text-slate-800">Scanned Resume Skills</h2>
                                        <p className="text-xs font-semibold text-slate-500">Extracted directly from your PDF</p>
                                    </div>
                                </div>

                                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">

                                    {/* Scanning Banner */}
                                    <div className="bg-gradient-to-r from-slate-900 to-indigo-900 p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                                            <Sparkles size={14} className="animate-pulse" /> AI Extraction Complete
                                        </div>
                                        <button className="text-white/60 hover:text-white text-xs font-bold transition-colors" onClick={() => window.location.href = '/upload'}>
                                            Re-Scan Resume
                                        </button>
                                    </div>

                                    {/* Skills List */}
                                    <div className="p-3">
                                        {SCANNED_SKILLS.map((skill, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-colors group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center group-hover:bg-indigo-100 group-hover:text-indigo-600 border border-slate-200 group-hover:border-indigo-200 transition-colors">
                                                        {skill.type.includes('Data') ? <Database size={14} /> :
                                                            skill.type.includes('Layout') ? <LayoutTemplate size={14} /> :
                                                                <Code2 size={14} />}
                                                    </div>
                                                    <div>
                                                        <p className="font-extrabold text-slate-800 text-sm group-hover:text-indigo-700 transition-colors">{skill.name}</p>
                                                        <p className="text-xs font-semibold text-slate-400">{skill.type}</p>
                                                    </div>
                                                </div>
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm">
                                                    {skill.level}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>

                            {/* 🏆 Right Column: Completed Startup Tasks / Internships */}
                            <div className="lg:col-span-7 space-y-6">

                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner">
                                        <Award size={20} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-extrabold text-slate-800">Completed Internship Tasks</h2>
                                        <p className="text-xs font-semibold text-slate-500">Verified real-world experience built on SkillBridge</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {COMPLETED_TASKS.map(task => (
                                        <div key={task.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group">

                                            {/* Success Accent Ribbon */}
                                            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />

                                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <MonitorCheck size={16} className="text-emerald-500" />
                                                        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight group-hover:text-emerald-600 transition-colors">{task.title}</h3>
                                                    </div>
                                                    <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
                                                        <BriefcaseBusiness size={14} className="text-indigo-400" />
                                                        {task.company}
                                                    </p>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                        <CheckCircle2 size={12} className="mr-1" /> Verified
                                                    </span>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">{task.date}</p>
                                                </div>
                                            </div>

                                            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mt-4">
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Skills Proven & Solidified</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {task.verifiedSkills.map((s, i) => (
                                                        <span key={i} className="px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5">
                                                            {SCANNED_SKILLS.some(scanned => scanned.name === s) && (
                                                                <Zap size={10} className="text-amber-500" />
                                                            )}
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                        </div>
                                    ))}

                                    {/* Call to action card */}
                                    <div className="mt-6 border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center bg-white/50 hover:bg-slate-50 hover:border-indigo-300 transition-colors cursor-pointer group" onClick={() => window.location.href = '/tasks'}>
                                        <div className="w-14 h-14 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <Briefcase size={24} />
                                        </div>
                                        <h4 className="text-lg font-extrabold text-slate-800">Ready for your next challenge?</h4>
                                        <p className="text-sm font-medium text-slate-500 mt-1 max-w-sm">Browse the Startup Internship Tasks board to find new mini-projects to complete.</p>
                                        <button className="mt-5 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-indigo-600 transition-colors shadow-md">
                                            View Open Tasks
                                        </button>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </main>
            </div>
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
