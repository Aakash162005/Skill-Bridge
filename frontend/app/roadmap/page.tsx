'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap, CheckCircle2, Circle, Clock,
    PlaySquare, BookOpen, ExternalLink, PlayCircle, Trophy, Route,
    ChevronRight, ArrowRight, Brain, Milestone, Star, Calendar,
    Globe, Code
} from 'lucide-react';

export default function RoadmapPage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');
    const [scannedData, setScannedData] = useState<any>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('skillbridge_user');
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed?.name) {
                    const capitalized = parsed.name.charAt(0).toUpperCase() + parsed.name.slice(1);
                    setUserName(capitalized);
                    setUserInitial(capitalized.charAt(0));
                }
            } catch (e) { }
        }

        // Load Dynamic Roadmap from Scanned Resume Analysis
        const storedScanned = localStorage.getItem('skillbridge_scanned_skills');
        if (storedScanned) {
            try {
                const parsed = JSON.parse(storedScanned);
                if (parsed) setScannedData(parsed);
            } catch (e) { }
        }
    }, []);

    const roadmapSteps = scannedData?.roadmap || [];
    const totalSteps = roadmapSteps.length;
    const progressPercent = totalSteps > 0 ? 20 : 0; // Fixed starting progress for visualization

    // Helper to get Icon by type
    const getResourceIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'youtube': return <PlayCircle size={14} className="text-red-500" />;
            case 'course': return <PlayCircle size={14} className="text-purple-500" />;
            case 'github': return <Code size={14} className="text-slate-800" />;
            default: return <Globe size={14} className="text-sky-500" />;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden relative">

            {/* 🧭 Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-100/30 blur-[120px] pointer-events-none -z-10" />

                {/* 🔝 Top Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-lg shadow-violet-100">
                            <Route size={20} />
                        </div>
                        <span className="font-extrabold text-slate-800 text-lg tracking-tight">Interactive Roadmap</span>
                    </div>
                    <div className="flex items-center gap-3 pl-4 cursor-pointer group">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                            {userInitial}
                        </div>
                        <span className="font-bold text-sm text-slate-600 group-hover:text-indigo-600 transition-colors hidden sm:block">{userName}</span>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto px-6 lg:px-10 py-10">
                    <div className="max-w-4xl mx-auto space-y-10">

                        {/* 🛤 Section 1: Hero Header */}
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-10 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden">
                            <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-indigo-50/50 rounded-full blur-[80px]" />
                            <div className="relative z-10 space-y-4 text-center md:text-left">
                                <span className="px-3 py-1 bg-violet-50 text-violet-600 text-[10px] font-extrabold uppercase tracking-widest rounded-full border border-violet-100">AI Path Optimization</span>
                                <h1 className="text-3xl font-black text-slate-900 leading-tight">Becoming a {scannedData?.role || 'Job-Ready Candidate'}</h1>
                                <p className="text-slate-500 font-medium text-lg">Follow this generated career sequence to close your current gaps.</p>
                            </div>

                            <div className="relative shrink-0 flex items-center gap-6 bg-slate-50 border border-slate-200 px-6 py-6 rounded-[24px]">
                                <div className="text-center">
                                    <h4 className="text-3xl font-black text-indigo-600">{totalSteps}</h4>
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Major Steps</p>
                                </div>
                                <div className="h-10 w-px bg-slate-200" />
                                <div className="text-center">
                                    <h4 className="text-3xl font-black text-violet-600">8</h4>
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Weeks Path</p>
                                </div>
                            </div>
                        </div>

                        {/* 📊 Section 2: Journey Milestones */}
                        <div className="relative space-y-12">
                            {/* Connection Line */}
                            <div className="absolute left-[34px] top-6 bottom-6 w-[3px] bg-gradient-to-b from-indigo-500 via-violet-400 to-slate-200 rounded-full hidden sm:block" />

                            {roadmapSteps.length > 0 ? roadmapSteps.map((step: any, index: number) => (
                                <div key={index} className="relative group sm:pl-20">
                                    {/* Timeline Marker */}
                                    <div className="hidden sm:flex absolute left-[20px] top-4 w-8 h-8 rounded-xl bg-white border-4 border-indigo-50 items-center justify-center shadow-lg transition-transform group-hover:scale-110 z-10">
                                        <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                                    </div>

                                    {/* Content Card */}
                                    <div className={`bg-white border rounded-[28px] overflow-hidden transition-all duration-300 ${index === 0 ? 'border-indigo-500 ring-4 ring-indigo-50 shadow-xl shadow-indigo-100' : 'border-slate-100 shadow-sm hover:border-slate-300 hover:shadow-md'}`}>
                                        <div className="flex flex-col md:flex-row">
                                            {/* Left Card: Step Details */}
                                            <div className="flex-1 p-8">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${index === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>Step {index + 1}</span>
                                                    <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-100 text-slate-500 text-[11px] font-bold rounded-lg leading-none">
                                                        <Calendar size={13} strokeWidth={2.5} /> {step.time || '1 Week'}
                                                    </span>
                                                </div>

                                                <h3 className="text-2xl font-black text-slate-800 mb-2 leading-tight">{step.title || `Week ${step.week}`}</h3>
                                                <p className="text-slate-500 font-bold text-sm mb-4 uppercase tracking-wide opacity-80">{step.topic}</p>

                                                {/* ✨ Task List */}
                                                {step.tasks && step.tasks.length > 0 && (
                                                    <div className="space-y-2 mb-6">
                                                        {step.tasks.map((task: string, tIdx: number) => (
                                                            <div key={tIdx} className="flex items-center gap-2.5 px-3 py-2 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                                                <span className="text-[13px] font-semibold text-indigo-900">{task}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {step.description && <p className="text-slate-600 font-medium text-[15px] leading-relaxed mb-6">{step.description}</p>}

                                                {/* 🔥 Recommended Courses/Resources */}
                                                <div className="space-y-4">
                                                    <div className="flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-widest pl-1">
                                                        <BookOpen size={13} fill="currentColor" /> Recommended Courses
                                                    </div>
                                                    <div className="flex flex-wrap gap-2">
                                                        {(step.resources || []).map((resource: any, rIdx: number) => (
                                                            <a
                                                                key={rIdx}
                                                                href={resource.link || '#'}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-50 hover:bg-white border border-slate-100 hover:border-indigo-300 hover:shadow-lg transition-all rounded-2xl text-[13px] font-bold text-slate-700 hover:text-indigo-700"
                                                            >
                                                                {getResourceIcon(resource.type)}
                                                                {resource.label}
                                                                <ArrowRight size={13} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all ml-1" />
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Card Sidebar (Only Desktop/Large) */}
                                            <div className={`hidden md:flex flex-col w-48 border-l p-8 items-center justify-center text-center ${index === 0 ? 'bg-indigo-50/30' : 'bg-slate-50/20'}`}>
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${index === 0 ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white text-slate-300 border border-slate-100'}`}>
                                                    {index === 0 ? <Zap className="fill-current" size={24} /> : <Milestone size={24} />}
                                                </div>
                                                <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${index === 0 ? 'text-indigo-600' : 'text-slate-400'}`}>
                                                    {index === 0 ? 'Next Up' : 'Unlocked'}
                                                </div>
                                                <p className="text-[11px] font-bold text-slate-500 px-2">{index === 0 ? "Highest impact first." : "Focus on basic first."}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-20 animate-in fade-in-0 duration-1000">
                                    <div className="w-20 h-20 bg-slate-100 rounded-3xl mx-auto flex items-center justify-center mb-6">
                                        <Target size={32} className="text-slate-300" />
                                    </div>
                                    <h2 className="text-xl font-extrabold text-slate-700">No Roadmap Found</h2>
                                    <p className="text-slate-400 font-bold mb-8">Please upload your resume to generate a path.</p>
                                    <button
                                        onClick={() => window.location.href = '/upload'}
                                        className="px-8 py-3 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:scale-105 transition-all"
                                    >
                                        Upload Resume
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* 🏁 Footer Achievement Banner */}
                        {roadmapSteps.length > 0 && (
                            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-[32px] p-8 text-center text-white shadow-xl shadow-emerald-100">
                                <Trophy size={48} className="mx-auto mb-4 drop-shadow-md" />
                                <h3 className="text-2xl font-black mb-2 tracking-tight">Complete this Path to get Certified</h3>
                                <p className="text-emerald-50 font-bold opacity-90 max-w-sm mx-auto mb-6">Finish all 8 weeks to earn the SkillBridge Industry Readiness Badge.</p>
                                <button className="px-10 py-3 bg-white text-emerald-600 font-black rounded-[20px] shadow-lg hover:scale-105 active:scale-95 transition-all">Start Your Journey</button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
