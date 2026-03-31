'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap, ChevronDown, CheckCircle2, XCircle,
    ArrowRight, BookOpen, Layers, Milestone, BriefcaseBusiness,
    Award, TrendingUp, Sparkles, Star
} from 'lucide-react';

const ACQUIRED_SKILLS = ['Git', 'SQL', 'Python', 'Programming Fundamentals'];

export default function SkillGapPage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Dynamic Data from Resume Scan
    const [scannedData, setScannedData] = useState<any>(null);
    const [selectedRole, setSelectedRole] = useState<string>('Software Engineer');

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

        // Load Scanned Resume Data
        const storedScanned = localStorage.getItem('skillbridge_scanned_skills');
        if (storedScanned) {
            try {
                const parsed = JSON.parse(storedScanned);
                if (parsed) {
                    setScannedData(parsed);
                    setSelectedRole(parsed.role || 'Software Engineer');
                }
            } catch (e) { }
        }
    }, []);

    const skillsCount = scannedData?.skills?.length || 0;
    const missingCount = scannedData?.missing?.length || 0;
    const matchVal = scannedData?.resume_score || Math.round((skillsCount / (skillsCount + missingCount)) * 100) || 0;

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden relative">

            {/* 🧭 Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-100/30 blur-[120px] pointer-events-none -z-10" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-violet-100/30 blur-[120px] pointer-events-none -z-10" />

                {/* 🔝 Top Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-100">
                            <Target size={20} />
                        </div>
                        <span className="font-extrabold text-slate-800 text-lg">AI Performance Gap</span>
                    </div>
                    <div className="flex items-center gap-3 pl-4 cursor-pointer group">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                            {userInitial}
                        </div>
                        <span className="font-bold text-sm text-slate-600 group-hover:text-indigo-600 transition-colors hidden sm:block">{userName}</span>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                    <div className="max-w-5xl mx-auto space-y-10">

                        {/* 🏆 Section 1: Role Overview */}
                        <div className="relative bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:flex-row gap-10 items-center justify-between">
                            <div className="relative z-10 space-y-4 max-w-lg text-center lg:text-left">
                                <div className="flex flex-col sm:flex-row items-center gap-3 mb-2">
                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-extrabold uppercase tracking-[.2em] rounded-full border border-indigo-100 whitespace-nowrap">AI Role Analysis</span>
                                    {scannedData?.experience_level && (
                                        <span className="px-3 py-1 bg-amber-50 text-amber-700 text-[10px] font-extrabold uppercase tracking-[.2em] rounded-full border border-amber-100 whitespace-nowrap">Level: {scannedData.experience_level}</span>
                                    )}
                                </div>
                                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">{selectedRole}</h1>
                                <p className="text-slate-500 font-medium text-lg leading-relaxed">{scannedData?.industry_gap || 'Analysis of your resume against current 2025 industry standards.'}</p>
                            </div>

                            <div className="relative shrink-0 flex items-center justify-center">
                                <div className="absolute w-48 h-48 bg-indigo-50 rounded-full blur-[60px] -z-10" />
                                <div className="relative w-40 h-40 flex items-center justify-center">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent"
                                            strokeDasharray={440}
                                            strokeDashoffset={440 - (440 * matchVal) / 100}
                                            strokeLinecap="round"
                                            className="text-indigo-600 transition-all duration-1000 ease-out"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-4xl font-black text-slate-800">{matchVal}%</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Match</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 📊 Section 2: Skills Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Identified Skills (Acquired) */}
                            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
                                <div className="bg-emerald-50/50 border-b border-emerald-100 p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                                            <CheckCircle2 size={22} />
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-emerald-900 leading-none mb-1 text-lg">Your Arsenal</h3>
                                            <p className="text-emerald-700/60 text-xs font-bold uppercase tracking-wider">Acquired Skills</p>
                                        </div>
                                    </div>
                                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">{skillsCount} Extracted</span>
                                </div>
                                <div className="p-8 flex-1 bg-slate-50/20">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {(scannedData?.skills || ACQUIRED_SKILLS).map((skill: string) => (
                                            <div key={skill} className="flex items-center gap-2.5 p-3.5 bg-white border border-emerald-100 rounded-2xl shadow-sm hover:border-emerald-300 transition-all group">
                                                <Star size={14} className="text-emerald-500 fill-emerald-500 group-hover:scale-125 transition-transform" />
                                                <span className="font-bold text-slate-700 text-sm">{skill}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Missing Skills (Gaps) */}
                            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden h-full flex flex-col">
                                <div className="bg-rose-50/50 border-b border-rose-100 p-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
                                            <XCircle size={22} />
                                        </div>
                                        <div>
                                            <h3 className="font-extrabold text-rose-900 leading-none mb-1 text-lg">The Gaps</h3>
                                            <p className="text-rose-700/60 text-xs font-bold uppercase tracking-wider">Critical Missing</p>
                                        </div>
                                    </div>
                                    <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-black">{missingCount} Industry Needs</span>
                                </div>
                                <div className="p-8 flex-1 bg-slate-50/20">
                                    <div className="space-y-3">
                                        {(scannedData?.missing || []).map((skill: string) => (
                                            <div key={skill} className="flex items-center justify-between p-4 bg-white border border-rose-100 rounded-2xl shadow-sm hover:border-rose-300 transition-all group">
                                                <div className="flex items-center gap-3">
                                                    <TrendingUp size={16} className="text-rose-500 group-hover:scale-110 transition-transform" />
                                                    <span className="font-bold text-slate-700 text-[15px]">{skill}</span>
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-[.1em] text-rose-500 bg-rose-50 px-2.5 py-1 rounded-lg">High Priority</span>
                                            </div>
                                        ))}
                                        {/* Suggested Skills Banner if gaps are list is empty */}
                                        {(!scannedData?.missing || scannedData.missing.length === 0) && (
                                            <p className="text-center text-slate-400 py-10 font-bold italic">No major gaps detected! Great job.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 🔥 Section 3: Smart Recommendations (Upskilling) */}
                        <div className="bg-gradient-to-br from-indigo-900 to-violet-950 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

                            <div className="flex flex-col xl:flex-row gap-12 relative z-10">
                                <div className="flex-1 space-y-6">
                                    <div className="flex items-center gap-3">
                                        <Sparkles className="text-amber-400 fill-amber-400" size={32} />
                                        <h3 className="text-3xl font-black text-white tracking-tight">AI Upskill Recommendations</h3>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {(scannedData?.suggested || []).map((skill: string, idx: number) => (
                                            <div key={idx} className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl hover:bg-white/20 transition-all group">
                                                <div className="w-8 h-8 rounded-lg bg-indigo-500/30 text-indigo-300 flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">{idx + 1}</div>
                                                <span className="text-white font-bold leading-tight">{skill}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                                        <div className="flex items-start gap-3">
                                            <BookOpen size={20} className="text-sky-400 shrink-0 mt-1" />
                                            <p className="text-indigo-200/80 text-sm font-medium leading-relaxed italic">
                                                "Industry research shows these {scannedData?.suggested?.length || 0} skills are currently experiencing the highest demand growth in the **{scannedData?.domain || scannedData?.role}** domain."
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="xl:w-80 flex flex-col gap-4 shrink-0">
                                    <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/10 space-y-6">
                                        <div>
                                            <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-3">Next Step</p>
                                            <button
                                                onClick={() => window.location.href = '/roadmap'}
                                                className="w-full py-4 bg-white text-indigo-900 font-black rounded-2xl shadow-xl shadow-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                                            >
                                                Generate Roadmap <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                        <div className="h-px bg-white/10" />
                                        <div className="space-y-4">
                                            <h4 className="text-white text-sm font-bold flex items-center gap-2"><Award size={16} className="text-sky-400" /> Quick Projects</h4>
                                            {(scannedData?.projects?.slice(0, 2) || []).map((proj: any, i: number) => (
                                                <div key={i} className="text-indigo-200 text-[13px] leading-relaxed font-medium pb-4 border-b border-white/5 last:border-0">{proj.title || proj}</div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="h-20" />
                </main>
            </div>
        </div>
    );
}
