'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap, Search, Filter, Clock, CheckCircle2,
    X, BriefcaseBusiness, Upload, Code, Award, MessageSquare,
    ChevronRight, CalendarDays, Rocket, Layers
} from 'lucide-react';

const TASKS = [
    // Web Application Development
    {
        id: 1,
        title: 'Build Login Page UI',
        category: 'Web Application Development',
        company: 'TechStart Inc.',
        description: 'Design a highly responsive and modern login page using HTML and modern CSS (or Tailwind). Must include validation states.',
        difficulty: 'Beginner',
        skills: ['HTML', 'CSS', 'Tailwind'],
        deadline: '3 Days',
        status: 'open',
        requirements: ['Desktop and Mobile responsive', 'Hover states on buttons', 'Form validation logic'],
        expectedOutput: 'A live URL or GitHub repo with the working UI.',
        rewards: ['Certificate of UI Design', 'Feedback from Lead Designer']
    },
    {
        id: 2,
        title: 'Create REST API endpoints',
        category: 'Web Application Development',
        company: 'DataFlow Systems',
        description: 'Develop full CRUD API endpoints for managing user profiles using Spring Boot and connected to a MySQL database.',
        difficulty: 'Intermediate',
        skills: ['Java', 'Spring Boot', 'MySQL'],
        deadline: '7 Days',
        status: 'in-progress',
        requirements: ['GET, POST, PUT, DELETE methods', 'Proper HTTP status codes', 'Basic error handling'],
        expectedOutput: 'Working API repository with a Postman collection.',
        rewards: ['Backend Experience Badge', 'Architecture Review']
    },
    {
        id: 3,
        title: 'Fix Dashboard UI Bug',
        category: 'Web Application Development',
        company: 'MetricDash',
        description: 'Improve the responsiveness of a faulty analytics dashboard. The charts are breaking the grid container on mobile devices.',
        difficulty: 'Advanced',
        skills: ['React', 'CSS Grid', 'Frontend'],
        deadline: '2 Days',
        status: 'completed',
        requirements: ['Identify CSS overflow issue', 'Write clean media queries', 'Test on mobile viewports'],
        expectedOutput: 'Pull Request resolving the issue.',
        rewards: ['Bug Hunter Certificate', 'Direct Startup Feedback']
    },

    // Data Analytics & Engineering
    {
        id: 4,
        title: 'Design Database Schema',
        category: 'Data Analytics & Engineering',
        company: 'Logistics AI',
        description: 'Create an optimized database schema for a delivery tracking application. Map out entities, relationships, and foreign keys.',
        difficulty: 'Intermediate',
        skills: ['SQL', 'Database Design'],
        deadline: '5 Days',
        status: 'applied',
        requirements: ['3rd Normal Form (3NF)', 'Entity Relationship Diagram (ERD)', 'Index recommendations'],
        expectedOutput: 'A PDF of the ERD and a .sql file with table creation scripts.',
        rewards: ['Data Architect Certificate', 'Startup Endorsement']
    },
    {
        id: 5,
        title: 'Clean Customer Dataset',
        category: 'Data Analytics & Engineering',
        company: 'RetailHub',
        description: 'Write a Python script using Pandas to clean corrupted customer records, handle missing values, and normalize text fields.',
        difficulty: 'Beginner',
        skills: ['Python', 'Pandas', 'Data Cleaning'],
        deadline: '4 Days',
        status: 'open',
        requirements: ['Remove null values', 'Standardize date formats', 'Output to clean CSV format'],
        expectedOutput: 'A Jupyter Notebook or Python file containing the cleaning pipeline.',
        rewards: ['Data Wrangling Badge', 'Dataset Review']
    },

    // Programming Languages & Algorithms
    {
        id: 6,
        title: 'Implement Search Algorithm',
        category: 'Programming Languages & Core',
        company: 'AlgoTrade',
        description: 'Optimize a massive array search function by implementing Binary Search instead of the current O(n) linear search.',
        difficulty: 'Intermediate',
        skills: ['Java', 'Data Structures', 'Algorithms'],
        deadline: '2 Days',
        status: 'open',
        requirements: ['O(log N) Time Complexity', 'Pass all unit tests', 'Handle Edge Cases cleanly'],
        expectedOutput: 'A fully commented Java class file with optimizations.',
        rewards: ['Algorithmic Certificate', 'Performance Review']
    }
];

export default function TasksPage() {
    const [userName, setUserName] = useState('Aakash');
    const [userInitial, setUserInitial] = useState('A');

    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedTask, setSelectedTask] = useState<typeof TASKS[0] | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [githubLink, setGithubLink] = useState('');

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
    }, []);

    // Filter Tasks by Search Query and Difficulty/Status Filters
    const filteredTasks = TASKS.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesFilter = activeFilter === 'All' ||
            task.difficulty === activeFilter ||
            task.status.toLowerCase() === activeFilter.toLowerCase();

        return matchesSearch && matchesFilter;
    });

    // Group by Category if no search is active
    const groupedTasks = filteredTasks.reduce((acc, task) => {
        if (!acc[task.category]) acc[task.category] = [];
        acc[task.category].push(task);
        return acc;
    }, {} as Record<string, typeof TASKS>);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'open':
                return <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-200">Open Task</span>;
            case 'applied':
                return <span className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-200 flex items-center gap-1"><Rocket size={12} /> Applied</span>;
            case 'in-progress':
                return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-200 flex items-center gap-1"><Clock size={12} /> In Progress</span>;
            case 'completed':
                return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200 flex items-center gap-1"><CheckCircle2 size={12} /> Completed</span>;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden relative">

            {/* 🧭 Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">

                {/* 🔝 Top Header */}
                <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
                    <div className="flex items-center gap-2">
                        <BriefcaseBusiness className="text-indigo-600 hidden sm:block" size={24} />
                        <span className="font-extrabold text-slate-800 text-lg">Startup Internships</span>
                    </div>

                    {/* New Live Global Search Bar */}
                    <div className="flex-1 max-w-lg mx-6 hidden lg:block">
                        <div className="relative flex items-center bg-slate-100 rounded-full border border-slate-200 hover:border-indigo-300 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100 transition-all px-4 shadow-sm">
                            <Search size={18} className="text-slate-400 shrink-0" />
                            <input
                                type="text"
                                placeholder="Search for tags, skills, or specific tasks..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="flex-1 bg-transparent border-none focus:ring-0 py-2.5 px-3 text-sm font-semibold outline-none placeholder:text-slate-400 text-slate-700 w-full"
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery('')} className="p-1 rounded-full hover:bg-slate-200 text-slate-400">
                                    <X size={14} />
                                </button>
                            )}
                        </div>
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

                    <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-sky-100/30 blur-[150px] pointer-events-none -z-10" />

                    <div className="max-w-6xl mx-auto">

                        {/* 🧭 1. Page Header */}
                        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div>
                                <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Mini Real-World Tasks</h1>
                                <p className="text-slate-500 text-lg font-medium">Work on real technical tasks from startups to gain verifiable experience.</p>
                            </div>

                            {/* Mobile Search Bar (only visible < LG screens) */}
                            <div className="w-full relative flex lg:hidden items-center bg-white rounded-xl border border-slate-200 focus-within:border-indigo-500 px-4 shadow-sm">
                                <Search size={18} className="text-slate-400 shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-1 bg-transparent border-none py-3 px-3 w-full outline-none font-semibold text-sm"
                                />
                            </div>
                        </div>

                        {/* 🎯 2. Filter Section */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-start gap-4 mb-10 overflow-x-auto w-full">
                            <div className="flex gap-2">
                                {['All', 'Beginner', 'Intermediate', 'Advanced', 'In-Progress', 'Applied'].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setActiveFilter(f)}
                                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeFilter === f
                                            ? 'bg-slate-800 text-white shadow-md'
                                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                                            }`}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 💼 3. Categories & Task Grid Rendering */}
                        {filteredTasks.length === 0 ? (
                            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
                                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Search size={24} />
                                </div>
                                <h2 className="text-xl font-bold text-slate-800 mb-2">No tasks found</h2>
                                <p className="text-slate-500 font-medium">Try adjusting your search query or filters.</p>
                            </div>
                        ) : searchQuery !== '' ? (
                            /* Flat Grid during Search */
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
                                {filteredTasks.map(task => <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />)}
                            </div>
                        ) : (
                            /* Categorized Sections when NOT Searching */
                            <div className="space-y-12 animate-in fade-in duration-300">
                                {Object.entries(groupedTasks).map(([category, tasks]) => (
                                    <div key={category}>

                                        {/* Category Header */}
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-10 h-10 bg-indigo-100 bg-opacity-60 text-indigo-600 rounded-xl flex items-center justify-center border border-indigo-100 shadow-sm">
                                                <Layers size={20} />
                                            </div>
                                            <h2 className="text-2xl font-extrabold text-slate-800">{category}</h2>
                                            <div className="flex-1 h-px bg-slate-200 ml-4 hidden md:block"></div>
                                        </div>

                                        {/* Category Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {tasks.map(task => <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />)}
                                        </div>

                                    </div>
                                ))}
                            </div>
                        )}

                    </div>
                </main>
            </div>

            {/* 📖 4. Task Details Section (Modal Overlay) */}
            {selectedTask && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 shadow-2xl">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => { setSelectedTask(null); setIsSubmitting(false); }} />

                    <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">

                        {/* Modal Header */}
                        <div className="p-8 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    {getStatusBadge(selectedTask.status)}
                                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider">
                                        {selectedTask.difficulty}
                                    </span>
                                </div>
                                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">{selectedTask.title}</h2>
                                <div className="flex items-center gap-4 text-sm font-semibold text-slate-500">
                                    <span className="flex items-center gap-1"><BriefcaseBusiness size={16} className="text-indigo-500" /> {selectedTask.company}</span>
                                    <span className="flex items-center gap-1"><CalendarDays size={16} className="text-rose-500" /> Due in {selectedTask.deadline}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => { setSelectedTask(null); setIsSubmitting(false); }}
                                className="w-10 h-10 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center transition-colors shrink-0"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body Scrollable */}
                        <div className="flex-1 overflow-y-auto p-8 bg-white">

                            {!isSubmitting ? (
                                <div className="space-y-8">

                                    {/* Scope */}
                                    <div>
                                        <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">Task Overview</h3>
                                        <p className="text-slate-700 font-medium leading-relaxed text-lg">
                                            {selectedTask.description}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Requirements */}
                                        <div>
                                            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">Implementation Requirements</h3>
                                            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
                                                {selectedTask.requirements.map((req, i) => (
                                                    <div key={i} className="flex items-start gap-3">
                                                        <CheckCircle2 size={18} className="text-indigo-500 shrink-0 mt-0.5" />
                                                        <span className="font-semibold text-slate-700 text-sm">{req}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Output & Skills */}
                                        <div className="space-y-6">
                                            <div>
                                                <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">Expected Output</h3>
                                                <div className="px-4 py-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-800 font-bold text-sm">
                                                    {selectedTask.expectedOutput}
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">Required Technical Skills</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedTask.skills.map(s => (
                                                        <span key={s} className="px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg shadow-sm">
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 🏆 7. Rewards Section */}
                                    <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-500/20">
                                        <h3 className="font-extrabold text-lg flex items-center gap-2 mb-4">
                                            <Award size={20} className="text-emerald-100" /> Completion Benefits
                                        </h3>
                                        <div className="flex flex-wrap gap-4">
                                            {selectedTask.rewards.map((reward, idx) => (
                                                <div key={idx} className="flex items-center gap-2 bg-black/10 px-4 py-2 rounded-xl font-bold text-sm">
                                                    {idx === 0 ? <Award size={16} /> : <MessageSquare size={16} />} {reward}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            ) : (
                                /* 📤 5. Task Submission UI */
                                <div className="animate-in fade-in slide-in-from-right-8 duration-300 max-w-xl mx-auto py-8">
                                    <div className="text-center mb-8">
                                        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Upload size={32} />
                                        </div>
                                        <h2 className="text-2xl font-extrabold text-slate-900">Submit Your Work</h2>
                                        <p className="text-slate-500 font-medium mt-2">Upload your assignment file or paste your GitHub repository link.</p>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="w-full border-2 border-dashed border-slate-300 rounded-3xl p-10 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 hover:border-indigo-400 transition-all cursor-pointer">
                                            <UploadCloud size={28} className="text-slate-400 mb-3" />
                                            <span className="font-bold text-slate-700">Drag & Drop your ZIP / PDF</span>
                                            <span className="text-xs font-semibold text-slate-400 mt-1">or click to browse</span>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="h-px bg-slate-200 flex-1" />
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">OR</span>
                                            <div className="h-px bg-slate-200 flex-1" />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                                <Code size={16} /> GitHub Repository URL
                                            </label>
                                            <input
                                                type="url"
                                                value={githubLink}
                                                onChange={(e) => setGithubLink(e.target.value)}
                                                placeholder="https://github.com/yourusername/repo"
                                                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none font-medium"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* 🔘 7. Action Buttons Footer */}
                        <div className="p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3 rounded-b-[2rem]">
                            {!isSubmitting ? (
                                <>
                                    {selectedTask.status === 'open' && (
                                        <button className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
                                            Apply for Task
                                        </button>
                                    )}
                                    {(selectedTask.status === 'applied' || selectedTask.status === 'in-progress') && (
                                        <button
                                            onClick={() => setIsSubmitting(true)}
                                            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-slate-800 hover:-translate-y-0.5 transition-all"
                                        >
                                            <Upload size={18} /> Submit Task
                                        </button>
                                    )}
                                    {selectedTask.status === 'completed' && (
                                        <button className="w-full sm:w-auto px-8 py-3.5 bg-emerald-100 text-emerald-700 font-bold rounded-xl flex items-center justify-center gap-2 cursor-default">
                                            <CheckCircle2 size={18} /> Validated & Completed
                                        </button>
                                    )}
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => setIsSubmitting(false)}
                                        className="w-full sm:w-auto px-6 py-3.5 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => { setSelectedTask(null); setIsSubmitting(false); }}
                                        className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all"
                                    >
                                        Final Submit <ChevronRight size={18} />
                                    </button>
                                </>
                            )}
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

// Extracted Task Card Component mapping
function TaskCard({ task, onClick }: { task: any, onClick: () => void }) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'open':
                return <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider border border-slate-200">Open Task</span>;
            case 'applied':
                return <span className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-200 flex items-center gap-1"><Rocket size={12} /> Applied</span>;
            case 'in-progress':
                return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-200 flex items-center gap-1"><Clock size={12} /> In Progress</span>;
            case 'completed':
                return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-200 flex items-center gap-1"><CheckCircle2 size={12} /> Completed</span>;
            default:
                return null;
        }
    };

    return (
        <div className="bg-white rounded-[1.5rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col group p-6 cursor-pointer" onClick={onClick}>
            <div className="flex justify-between items-start mb-4">
                {getStatusBadge(task.status)}
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                    <Clock size={12} /> {task.deadline}
                </span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">
                {task.title}
            </h3>
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-4">{task.company}</p>

            <p className="text-slate-500 font-medium text-sm mb-6 flex-1 line-clamp-2">
                {task.description}
            </p>

            <div className="space-y-4 border-t border-slate-100 pt-5 mt-auto">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Skills Needed:</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{task.difficulty}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {task.skills.map((s: string) => (
                        <span key={s} className="px-2.5 py-1 text-xs font-bold text-slate-600 bg-slate-100 rounded-md shadow-sm">
                            {s}
                        </span>
                    ))}
                </div>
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
