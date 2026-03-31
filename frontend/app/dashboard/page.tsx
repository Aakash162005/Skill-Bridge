'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Bell, Search, TrendingUp, CheckCircle2,
    XCircle, ArrowRight, Zap, Play, FileText, ChevronRight, Sparkles
} from 'lucide-react';

export default function DashboardPage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');

    const [scannedData, setScannedData] = useState<any>(null);

    useEffect(() => {
        // Read the mock user info we set during Login/Registration
        const storedUser = localStorage.getItem('skillbridge_user');
        if (storedUser) {
            try {
                const parsedNode = JSON.parse(storedUser);
                if (parsedNode && parsedNode.name) {
                    const formattedName = parsedNode.name.charAt(0).toUpperCase() + parsedNode.name.slice(1);
                    setUserName(formattedName);
                    setUserInitial(formattedName.charAt(0).toUpperCase());
                }
            } catch (e) { }
        }

        // Load Scanned Data
        const storedScanned = localStorage.getItem('skillbridge_scanned_skills');
        if (storedScanned) {
            try {
                setScannedData(JSON.parse(storedScanned));
            } catch (e) { }
        }
    }, []);

    const skillsCount = scannedData?.skills?.length || 0;
    const missingCount = scannedData?.missing?.length || 0;
    const matchVal = scannedData?.resume_score || Math.round((skillsCount / (skillsCount + missingCount)) * 100) || 0;

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">

            {/* 🧭 Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

                {/* Abstract Background Blur */}
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-100/40 blur-[100px] pointer-events-none -z-10" />

                {/* 🔝 2. Top Bar */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-4">
                        <div className="md:hidden w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                            <Zap size={16} />
                        </div>
                        <div>
                            <h1 className="text-xl font-extrabold text-slate-800">Hello, {userName} <span className="text-2xl inline-block origin-bottom-right hover:animate-bounce cursor-default">👋</span></h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors bg-slate-100 hover:bg-indigo-50 rounded-full">
                            <Bell size={20} />
                            <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer group">
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                                {userInitial}
                            </div>
                            <span className="font-semibold text-sm text-slate-600 group-hover:text-indigo-600 transition-colors hidden sm:block">{userName}</span>
                        </div>
                    </div>
                </header>

                {/* 🗂 Main Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-10 z-0 pb-24">

                    {/* 📊 3. Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <StatCard
                            title="Total Skills"
                            value={skillsCount.toString()}
                            subtitle="Extracted"
                            icon={<CheckCircle2 size={24} className="text-indigo-600" />}
                            bgColor="bg-indigo-50"
                            borderColor="border-indigo-100"
                        />
                        <StatCard
                            title="Missing Skills"
                            value={missingCount.toString()}
                            subtitle="To Learn"
                            icon={<XCircle size={24} className="text-rose-600" />}
                            bgColor="bg-rose-50"
                            borderColor="border-rose-100"
                        />
                        <StatCard
                            title="Job Readiness"
                            value={`${matchVal}%`}
                            subtitle={`${scannedData?.experience_level || 'Junior'} Level`}
                            icon={<TrendingUp size={24} className="text-emerald-600" />}
                            bgColor="bg-emerald-50"
                            borderColor="border-emerald-100"
                        />
                        <StatCard
                            title="Roadmap Steps"
                            value={(scannedData?.roadmap?.length || 0).toString()}
                            subtitle="Active Path"
                            icon={<Map size={24} className="text-sky-600" />}
                            bgColor="bg-sky-50"
                            borderColor="border-sky-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">

                        {/* Left Column (Wider) */}
                        <div className="xl:col-span-2 space-y-8">

                            {/* 📈 4. Skill Overview Section */}
                            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
                                        <Target className="text-indigo-600" /> Your Skill Summary
                                    </h2>
                                </div>

                                <div className="mb-8">
                                    <div className="flex justify-between text-sm font-bold mb-2">
                                        <span className="text-slate-700">Domain Match ({scannedData?.domain || 'General'})</span>
                                        <span className="text-indigo-600">{matchVal}%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-3 mb-2 overflow-hidden border border-slate-200/50">
                                        <div className="bg-gradient-to-r from-indigo-500 to-sky-400 h-3 rounded-full transition-all duration-1000" style={{ width: `${matchVal}%` }}></div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5">
                                        <h4 className="font-bold text-emerald-800 flex items-center gap-2 mb-4 text-sm">
                                            <CheckCircle2 size={16} /> Acquired Skills
                                        </h4>
                                        {(scannedData?.skills?.slice(0, 8) || ['No skills found']).map((s: any) => (
                                            <span key={typeof s === 'object' ? s.name : s} className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg truncate max-w-[120px]">
                                                {typeof s === 'object' ? s.name : s}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5">
                                        <h4 className="font-bold text-rose-800 flex items-center gap-2 mb-4 text-sm">
                                            <XCircle size={16} /> Missing Skills
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {(scannedData?.missing?.slice(0, 8) || ['Scan resume to see gaps']).map((s: any) => (
                                                <span key={typeof s === 'object' ? s.name : s} className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded-lg truncate max-w-[120px]">
                                                    {typeof s === 'object' ? s.name : s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 💼 6. Recent Tasks Section */}
                            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
                                        <Briefcase className="text-indigo-600" /> Available Tasks
                                    </h2>
                                    <button className="text-indigo-600 text-sm font-bold hover:text-indigo-800 flex items-center gap-1 transition-colors">
                                        View All <ArrowRight size={16} />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <TaskCard title="Build Login Page" company="TechStartup Inc." deadline="3 days" tag="Frontend" />
                                    <TaskCard title="Fix UI Bug in Dashboard" company="DataFlow Systems" deadline="2 days" tag="Debugging" />
                                    <TaskCard title="Implement REST API Endpoint" company="FinServe" deadline="5 days" tag="Backend" />
                                </div>
                            </div>
                        </div>

                        {/* Right Column (Narrower) */}
                        <div className="space-y-8">

                            {/* 📊 8. Job Readiness Indicator */}
                            <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-3xl border border-indigo-500 p-8 shadow-xl shadow-indigo-900/20 text-center relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[40px] rounded-full pointer-events-none" />

                                <h2 className="text-lg font-extrabold text-white mb-6 tracking-wide">Job Readiness</h2>

                                {/* Custom SVG Circle Meter */}
                                <div className="relative w-40 h-40 mx-auto mb-6 flex items-center justify-center">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                        <path
                                            className="text-indigo-950/50"
                                            strokeWidth="3.5"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)] transition-all duration-1000 ease-out"
                                            strokeDasharray={`${matchVal}, 100`}
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <div className="absolute text-center">
                                        <span className="text-4xl font-extrabold text-white">{matchVal}%</span>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                                    <p className="text-indigo-100 text-sm font-bold flex items-center justify-center gap-1.5">
                                        <Sparkles size={16} className="text-amber-300" />
                                        {matchVal > 70 ? 'Industry Ready!' : `Improve ${missingCount} more skills.`}
                                    </p>
                                </div>
                            </div>

                            {/* 🛤 5. Roadmap Preview Section */}
                            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
                                        <Map className="text-indigo-600" /> Learning Roadmap
                                    </h2>
                                </div>

                                <div className="relative border-l-2 border-indigo-100 ml-3 space-y-6 mb-8">
                                    {(scannedData?.roadmap?.slice(0, 3) || []).map((step: any, idx: number) => (
                                        <RoadmapStep key={idx} number={(idx + 1).toString()} title={step.topic || step.title} status={idx === 0 ? 'current' : 'upcoming'} />
                                    ))}
                                    {(!scannedData?.roadmap || scannedData.roadmap.length === 0) && (
                                        <p className="text-sm text-slate-400 italic font-medium">Scan resume to see your path.</p>
                                    )}
                                </div>

                                <button className="w-full py-3 px-4 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100 flex items-center justify-center gap-2">
                                    View Full Roadmap <ArrowRight size={18} />
                                </button>
                            </div>

                            {/* ⚡ 7. Quick Actions Section */}
                            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all">
                                <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2 mb-6">
                                    <Zap className="text-indigo-600" /> Quick Actions
                                </h2>

                                <div className="grid grid-cols-2 gap-3">
                                    <QuickAction icon={<UploadCloud size={20} />} label="Upload" color="bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100" />
                                    <QuickAction icon={<Search size={20} />} label="Analyze" color="bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100" />
                                    <QuickAction icon={<Play size={20} />} label="Learn" color="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100" />
                                    <QuickAction icon={<Lightbulb size={20} />} label="Projects" color="bg-sky-50 text-sky-600 border-sky-100 hover:bg-sky-100" />
                                </div>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

// Subcomponents

function SidebarItem({ icon, label, active = false, isDanger = false, href = "#" }: { icon: React.ReactNode, label: string, active?: boolean, isDanger?: boolean, href?: string }) {
    let baseClasses = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer font-semibold text-sm w-full";
    if (active) {
        baseClasses += " bg-indigo-50/80 text-indigo-700 border border-indigo-100";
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

function StatCard({ title, value, subtitle, icon, bgColor, borderColor }: any) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
            <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgColor} border ${borderColor}`}>
                    {icon}
                </div>
            </div>
            <h3 className="text-3xl font-extrabold text-slate-800 mb-1">{value}</h3>
            <p className="text-slate-500 font-semibold text-sm">{title}</p>
            {subtitle && <p className="text-xs text-slate-400 mt-2 font-medium">{subtitle}</p>}
        </div>
    );
}

function TaskCard({ title, company, deadline, tag }: any) {
    return (
        <div className="group flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-indigo-100 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mt-0.5 shrink-0">
                    <FileText size={18} />
                </div>
                <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{title}</h4>
                    <p className="text-xs font-semibold text-slate-500 mb-2">{company}</p>
                    <span className="inline-block px-2 py-1 bg-slate-200/50 text-slate-600 text-[10px] uppercase tracking-wider font-bold rounded">
                        {tag}
                    </span>
                </div>
            </div>
            <div className="text-right">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold border border-amber-100">
                    ⏰ {deadline}
                </div>
            </div>
        </div>
    );
}

function RoadmapStep({ number, title, status }: any) {
    const isCurrent = status === 'current';
    return (
        <div className="relative pl-6">
            <div className={`absolute -left-3.5 top-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-4 border-white ${isCurrent ? 'bg-indigo-600 text-white shadow-md shadow-indigo-300' : 'bg-slate-200 text-slate-500'}`}>
                {number}
            </div>
            <div>
                <h4 className={`font-bold ${isCurrent ? 'text-indigo-700' : 'text-slate-600'}`}>
                    {typeof title === 'object' ? (title.topic || title.title || 'Step') : title}
                </h4>
                {isCurrent && <p className="text-xs text-slate-500 mt-1 font-semibold">In Progress</p>}
            </div>
        </div>
    );
}

function QuickAction({ icon, label, color }: any) {
    return (
        <button className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${color}`}>
            {icon}
            <span className="text-xs font-bold">{label}</span>
        </button>
    );
}
