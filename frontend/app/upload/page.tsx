'use client';

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../../components/Sidebar';
import {
    UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, Zap, Paperclip, Send, FileText, Image as ImageIcon,
    CheckCircle2, XCircle, FileCheck2, ArrowRight, Bot, Loader2, File, X,
    MessageSquare, Plus, Trash2, Edit2, Pin, Sparkles, TrendingUp,
    BookOpen, Star, Award, ChevronRight, Brain, Layers
} from 'lucide-react';

type Message = {
    id: string;
    sender: 'user' | 'ai';
    text?: string;
    files?: Array<{ name: string; size: number; type: string }>;
    isAnalysis?: boolean;
    analysisData?: any;
};

const DOMAIN_COLORS: Record<string, { bg: string; text: string; border: string; gradient: string; icon: string }> = {
    'Frontend': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200', gradient: 'from-sky-500 to-indigo-500', icon: '🎨' },
    'Backend': { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', gradient: 'from-violet-600 to-purple-500', icon: '⚙️' },
    'Data Science': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', gradient: 'from-emerald-500 to-teal-500', icon: '📊' },
    'Mobile': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', gradient: 'from-orange-500 to-rose-500', icon: '📱' },
    'DevOps': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', gradient: 'from-amber-500 to-orange-500', icon: '🚀' },
    'General': { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200', gradient: 'from-slate-500 to-slate-700', icon: '💻' },
};

function getDomainStyle(domain?: string) {
    if (!domain) return DOMAIN_COLORS['General'];
    return DOMAIN_COLORS[domain] || DOMAIN_COLORS['General'];
}

export default function ChatUploadPage() {
    const [userName, setUserName] = useState('Aakash');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const [input, setInput] = useState('');
    const [attachments, setAttachments] = useState<File[]>([]);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            sender: 'ai',
            text: '👋 Hello! I\'m your SkillBridge AI Career Analyst.\n\nUpload your resume (PDF, PNG, JPG) and I\'ll instantly:\n• Detect your domain & primary role\n• Extract all your current skills\n• Identify critical skill gaps\n• Suggest the next skills to master\n• Build a personalized roadmap',
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    // Chat History State
    const [sessions, setSessions] = useState<{ id: string, title: string, messages: Message[], isPinned?: boolean }[]>([]);
    const [activeSessionId, setActiveSessionId] = useState<string>('default');

    const handleNewChat = () => {
        if (messages.length > 1) {
            setSessions(prev => [{
                id: activeSessionId,
                title: sessions.find(s => s.id === activeSessionId)?.title || messages.find(m => m.sender === 'user')?.text?.slice(0, 30) || 'Resume Analysis',
                messages: [...messages],
                isPinned: sessions.find(s => s.id === activeSessionId)?.isPinned
            }, ...prev.filter(s => s.id !== activeSessionId)]);
        }
        setActiveSessionId(Date.now().toString());
        setMessages([{
            id: '1',
            sender: 'ai',
            text: '👋 Hello! I\'m your SkillBridge AI Career Analyst.\n\nUpload your resume (PDF, PNG, JPG) and I\'ll instantly:\n• Detect your domain & primary role\n• Extract all your current skills\n• Identify critical skill gaps\n• Suggest the next skills to master\n• Build a personalized roadmap',
        }]);
        setAttachments([]);
        setInput('');
    };

    const loadSession = (id: string) => {
        if (messages.length > 1 && !sessions.find(s => s.id === activeSessionId)) {
            setSessions(prev => [{
                id: activeSessionId,
                title: sessions.find(s => s.id === activeSessionId)?.title || messages.find(m => m.sender === 'user')?.text?.slice(0, 30) || 'Resume Analysis',
                messages: [...messages],
                isPinned: sessions.find(s => s.id === activeSessionId)?.isPinned
            }, ...prev]);
        }
        const session = sessions.find(s => s.id === id);
        if (session) {
            setActiveSessionId(id);
            setMessages(session.messages);
            setAttachments([]);
            setInput('');
        }
    };

    const deleteSession = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setSessions(prev => prev.filter(s => s.id !== id));
        if (activeSessionId === id) handleNewChat();
    };

    const togglePinSession = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setSessions(prev => prev.map(s => s.id === id ? { ...s, isPinned: !s.isPinned } : s));
    };

    const renameSession = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const session = sessions.find(s => s.id === id);
        if (!session) return;
        const newTitle = window.prompt("Enter new chat title:", session.title);
        if (newTitle && newTitle.trim()) {
            setSessions(prev => prev.map(s => s.id === id ? { ...s, title: newTitle.trim() } : s));
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('skillbridge_user');
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                if (parsed?.name) setUserName(parsed.name.charAt(0).toUpperCase() + parsed.name.slice(1));
            } catch (e) { }
        }
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping, attachments]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setAttachments(prev => [...prev, ...newFiles]);
        }
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => prev.filter((_, i) => i !== index));
    };

    const handleSend = async () => {
        if (!input.trim() && attachments.length === 0) return;

        const currentAttachments = [...attachments];
        const currentInput = input;

        const userMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: currentInput,
            files: currentAttachments.map(f => ({ name: f.name, size: f.size, type: f.type }))
        };

        setMessages(prev => [...prev, userMessage]);
        const hasFiles = currentAttachments.length > 0;

        setInput('');
        setAttachments([]);
        setIsTyping(true);

        if (!hasFiles) {
            try {
                const history = messages.slice(-5)
                    .filter(m => !m.isAnalysis)
                    .map(m => ({
                        role: m.sender === 'ai' ? 'assistant' : 'user',
                        content: m.text || ''
                    }));

                const response = await fetch('http://localhost:8000/resumes/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: currentInput, history }),
                });

                if (!response.ok) throw new Error('Chat API failed');
                const aiData = await response.json();

                setMessages(prev => [...prev, {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: aiData.reply,
                    isAnalysis: false
                }]);
            } catch (error) {
                console.error(error);
                setMessages(prev => [...prev, {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: "Sorry, I am having trouble connecting. Ensure the backend is running.",
                    isAnalysis: false
                }]);
            } finally {
                setIsTyping(false);
            }
            return;
        }

        try {
            const formData = new FormData();
            formData.append('file', currentAttachments[0]);

            let jobRole = 'Software Engineer';
            if (currentInput.toLowerCase().includes('web developer')) jobRole = 'Web Developer';
            if (currentInput.toLowerCase().includes('data analyst')) jobRole = 'Data Analyst';
            if (currentInput.toLowerCase().includes('java developer')) jobRole = 'Java Developer';

            formData.append('jobRole', jobRole);
            if (currentInput) formData.append('textContent', currentInput);

            const response = await fetch('http://localhost:8000/resumes/analyze', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Failed to reach AI backend');
            const aiData = await response.json();

            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: `✅ Resume analyzed! Detected domain: **${aiData.domain || aiData.role}**. Here's your full career intelligence report:`,
                isAnalysis: true,
                analysisData: aiData
            };

            setMessages(prev => [...prev, aiResponse]);

            localStorage.setItem('skillbridge_scanned_skills', JSON.stringify({
                ...aiData,
                domain: aiData.domain || aiData.role,
                missing: aiData.missing_skills,
                suggested: aiData.suggested_skills,
            }));

        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: "Sorry, I encountered an error connecting to the API. Make sure the backend is running and GEMINI_API_KEY is in `.env`.",
                isAnalysis: false
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const getFileIcon = (type: string) => {
        if (type.includes('pdf')) return <FileText size={18} className="text-rose-500" />;
        if (type.includes('image')) return <ImageIcon size={18} className="text-sky-500" />;
        return <File size={18} className="text-indigo-500" />;
    };

    return (
        <div className="flex h-screen bg-white text-slate-800 font-sans overflow-hidden">

            {/* 🧭 Main Sidebar */}
            <Sidebar />

            {/* 📚 Chat History Sidebar */}
            <div className="w-60 bg-slate-50 border-r border-slate-200 hidden lg:flex flex-col shrink-0 overflow-hidden">
                <div className="p-3 border-b border-slate-200">
                    <button
                        onClick={handleNewChat}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-3 rounded-xl transition-all shadow-sm text-sm"
                    >
                        <Plus size={15} /> New Analysis
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-3">
                    {messages.length > 1 && (
                        <div>
                            <div className="text-[10px] font-bold text-slate-400 mb-1.5 px-2 uppercase tracking-wider">Current</div>
                            <button className="w-full text-left px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold truncate flex items-center gap-2 border border-indigo-100">
                                <MessageSquare size={13} className="shrink-0" />
                                {messages.find(m => m.sender === 'user')?.text?.slice(0, 22) || 'Current Chat'}...
                            </button>
                        </div>
                    )}
                    {sessions.some(s => s.isPinned && s.id !== activeSessionId) && (
                        <div>
                            <div className="text-[10px] font-bold text-slate-400 mb-1.5 px-2 uppercase tracking-wider">Pinned</div>
                            <div className="space-y-1">
                                {sessions.filter(s => s.isPinned && s.id !== activeSessionId).map(session => (
                                    <div key={session.id} className="relative group flex items-center">
                                        <button onClick={() => loadSession(session.id)} className="flex-1 text-left px-3 py-2 text-slate-700 hover:bg-slate-200/60 rounded-lg text-xs font-medium truncate flex items-center gap-2 transition-colors">
                                            <Pin size={12} className="shrink-0 text-indigo-500 fill-indigo-100" />
                                            <span className="truncate pr-14">{session.title}</span>
                                        </button>
                                        <div className="absolute right-0 opacity-0 group-hover:opacity-100 flex items-center gap-1.5 bg-gradient-to-l from-slate-200 via-slate-200 to-transparent pl-4 pr-1.5 py-1 rounded-r-lg h-full transition-opacity duration-200 z-10">
                                            <button onClick={(e) => togglePinSession(e, session.id)} className="text-slate-400 hover:text-indigo-600 transition-colors"><Pin size={12} className="fill-current" /></button>
                                            <button onClick={(e) => renameSession(e, session.id)} className="text-slate-400 hover:text-sky-600 transition-colors"><Edit2 size={12} /></button>
                                            <button onClick={(e) => deleteSession(e, session.id)} className="text-slate-400 hover:text-rose-600 transition-colors"><Trash2 size={12} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {sessions.some(s => !s.isPinned && s.id !== activeSessionId) && (
                        <div>
                            <div className="text-[10px] font-bold text-slate-400 mb-1.5 px-2 uppercase tracking-wider">Recent</div>
                            <div className="space-y-1">
                                {sessions.filter(s => !s.isPinned && s.id !== activeSessionId).map(session => (
                                    <div key={session.id} className="relative group flex items-center">
                                        <button onClick={() => loadSession(session.id)} className="flex-1 text-left px-3 py-2 text-slate-600 hover:bg-slate-200/60 rounded-lg text-xs font-medium truncate flex items-center gap-2 transition-colors">
                                            <MessageSquare size={13} className="shrink-0 text-slate-400" />
                                            <span className="truncate pr-14">{session.title}</span>
                                        </button>
                                        <div className="absolute right-0 opacity-0 group-hover:opacity-100 flex items-center gap-1.5 bg-gradient-to-l from-slate-200 via-slate-200 to-transparent pl-4 pr-1.5 py-1 rounded-r-lg h-full transition-opacity duration-200 z-10">
                                            <button onClick={(e) => togglePinSession(e, session.id)} className="text-slate-400 hover:text-indigo-600 transition-colors"><Pin size={12} /></button>
                                            <button onClick={(e) => renameSession(e, session.id)} className="text-slate-400 hover:text-sky-600 transition-colors"><Edit2 size={12} /></button>
                                            <button onClick={(e) => deleteSession(e, session.id)} className="text-slate-400 hover:text-rose-600 transition-colors"><Trash2 size={12} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* 💬 Main Chat Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative bg-white">

                {/* Top Header */}
                <header className="h-14 border-b border-slate-200 flex items-center justify-between px-5 z-10 sticky top-0 bg-white/90 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-sm">
                            <Brain size={16} />
                        </div>
                        <div>
                            <span className="font-bold text-slate-800 text-sm">AI Resume Analyzer</span>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-[11px] text-emerald-600 font-semibold">Gemini AI</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full border border-indigo-100">
                            <Sparkles size={12} /> Skill Intelligence
                        </span>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-sky-400 flex items-center justify-center text-white font-bold text-sm shadow-sm ring-2 ring-white">
                            {userName.charAt(0)}
                        </div>
                    </div>
                </header>

                {/* Message Thread */}
                <main ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
                    <div className="max-w-3xl mx-auto space-y-6 pb-10">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex gap-3 ${msg.sender === 'ai' ? '' : 'flex-row-reverse'}`}>
                                {/* Avatar */}
                                <div className={`w-8 h-8 shrink-0 rounded-xl flex items-center justify-center shadow-sm ${msg.sender === 'ai' ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                    {msg.sender === 'ai' ? <Bot size={17} /> : <User size={17} />}
                                </div>

                                {/* Content */}
                                <div className={`flex flex-col gap-2 max-w-[88%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                    {/* Text Bubble */}
                                    {msg.text && (
                                        <div className={`px-4 py-3 rounded-2xl text-[14px] leading-relaxed whitespace-pre-line ${msg.sender === 'ai'
                                            ? 'bg-slate-50 border border-slate-100 text-slate-800 rounded-tl-sm'
                                            : 'bg-indigo-600 text-white rounded-tr-sm shadow-md shadow-indigo-200'
                                            }`}>
                                            {msg.text}
                                        </div>
                                    )}

                                    {/* Attachment Pill */}
                                    {msg.files && msg.files.map((f, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-white border border-slate-200 shadow-sm rounded-xl py-2.5 px-4 w-64">
                                            <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                                                {getFileIcon(f.type)}
                                            </div>
                                            <div className="overflow-hidden">
                                                <p className="text-sm font-bold text-slate-700 truncate">{f.name}</p>
                                                <p className="text-xs font-medium text-slate-400">{(f.size / 1024 / 1024).toFixed(2)} MB • Document</p>
                                            </div>
                                        </div>
                                    ))}

                                    {/* 🧠 AI Analysis Card */}
                                    {msg.sender === 'ai' && msg.isAnalysis && msg.analysisData && (
                                        <AnalysisCard data={msg.analysisData} />
                                    )}
                                </div>
                            </div>
                        ))}

                        {isTyping && (
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shrink-0">
                                    <Bot size={17} />
                                </div>
                                <div className="px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-sm text-slate-500 flex items-center gap-2.5">
                                    <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                                    <span className="text-sm">Analyzing resume with Gemini AI...</span>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* ⌨️ Bottom Input Area */}
                <div className="p-4 bg-white border-t border-slate-100 z-10 w-full max-w-4xl mx-auto">

                    {/* Upload Hint Banner */}
                    {messages.length === 1 && attachments.length === 0 && (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="mb-3 cursor-pointer flex items-center gap-3 bg-gradient-to-r from-indigo-50 to-violet-50 border border-indigo-200 border-dashed rounded-2xl px-4 py-3 hover:from-indigo-100 hover:to-violet-100 transition-all group"
                        >
                            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                                <UploadCloud size={20} className="text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-indigo-700">Upload your Resume</p>
                                <p className="text-xs text-indigo-500">PDF, PNG or JPG • AI will scan skills & suggest improvements</p>
                            </div>
                            <ChevronRight size={18} className="ml-auto text-indigo-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                    )}

                    {/* Queued Attachments View */}
                    {attachments.length > 0 && (
                        <div className="flex gap-3 mb-3 px-1 overflow-x-auto">
                            {attachments.map((file, idx) => (
                                <div key={idx} className="relative flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-2 w-56 shrink-0 group">
                                    <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center border border-slate-100 shrink-0">
                                        {getFileIcon(file.type)}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-xs font-bold text-slate-700 truncate">{file.name}</p>
                                        <p className="text-[10px] font-semibold text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                    <button
                                        onClick={() => removeAttachment(idx)}
                                        className="absolute -top-2 -right-2 bg-slate-200 hover:bg-rose-500 hover:text-white text-slate-500 p-1 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <X size={11} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="relative flex items-end bg-slate-100 rounded-3xl border border-slate-200 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100 transition-all p-2 px-3 shadow-sm">

                        <input
                            type="file"
                            multiple
                            accept="application/pdf,image/png,image/jpeg"
                            className="hidden"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                        />

                        <button
                            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-full transition-colors shrink-0 mb-0.5"
                            onClick={() => fileInputRef.current?.click()}
                            title="Attach Resume (PDF, PNG, JPG)"
                        >
                            <Paperclip size={20} className="-rotate-45" />
                        </button>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder="Ask a career question or attach your resume..."
                            className="flex-1 bg-transparent border-none focus:ring-0 resize-none max-h-32 min-h-[44px] py-3 px-2 text-[14px] outline-none placeholder:text-slate-400"
                            rows={1}
                        />

                        <button
                            onClick={handleSend}
                            disabled={!input.trim() && attachments.length === 0}
                            className={`p-2 rounded-full shrink-0 mb-0.5 transition-all ${input.trim() || attachments.length > 0
                                ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 shadow-indigo-200'
                                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                        >
                            <Send size={17} className="translate-x-px translate-y-px" />
                        </button>
                    </div>
                    <p className="text-center text-[11px] text-slate-400 mt-2.5 hidden sm:block">
                        SkillBridge AI · Powered by Google Gemini · Results may not be 100% accurate
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ──────────────────────────────────────────────
   🧠 Analysis Card Component
   ────────────────────────────────────────────── */
function AnalysisCard({ data }: { data: any }) {
    const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'roadmap'>('overview');
    const domainStyle = getDomainStyle(data.domain);

    return (
        <div className="w-full mt-1 animate-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden w-full max-w-2xl">

                {/* Domain Hero Header */}
                <div className={`bg-gradient-to-r ${domainStyle.gradient} p-5 text-white relative overflow-hidden`}>
                    <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full"></div>
                    <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/5 rounded-full"></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-3xl">{domainStyle.icon}</span>
                            <div>
                                <div className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-0.5">Detected Domain</div>
                                <h3 className="text-xl font-extrabold">{data.role}</h3>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap mt-3">
                            <span className="px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-full border border-white/30">
                                {data.domain || 'General'} Track
                            </span>
                            <span className="px-2.5 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-bold rounded-full border border-white/30 flex items-center gap-1">
                                <Award size={11} /> {data.experience_level || 'Junior'} Level
                            </span>
                            <span className="px-2.5 py-1 bg-amber-400 text-indigo-900 text-xs font-black rounded-full border border-amber-300 flex items-center gap-1 shadow-lg shadow-amber-500/20">
                                <Star size={11} className="fill-current" /> {data.resume_score || 0}/100 Score
                            </span>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex border-b border-slate-100 bg-slate-50/50">
                    {([
                        { id: 'overview', label: 'Overview', icon: <Layers size={13} /> },
                        { id: 'skills', label: 'Skills', icon: <Sparkles size={13} /> },
                        { id: 'roadmap', label: 'Roadmap', icon: <Map size={13} /> },
                    ] as const).map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition-all ${activeTab === tab.id
                                ? 'text-indigo-700 border-b-2 border-indigo-600 bg-white'
                                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                                }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-5">

                    {/* ── Tab: Overview ── */}
                    {activeTab === 'overview' && (
                        <div className="space-y-4">
                            {/* Industry Gap */}
                            {data.industry_gap && (
                                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                                    <h4 className="font-bold text-amber-800 text-xs flex items-center gap-2 mb-2">
                                        <Target size={14} className="text-amber-600" /> Industry Gap Analysis
                                    </h4>
                                    <p className="text-amber-900 text-sm leading-relaxed">{data.industry_gap}</p>
                                </div>
                            )}

                            {/* Project Ideas */}
                            {data.projects?.length > 0 && (
                                <div>
                                    <h4 className="font-bold text-slate-700 text-xs flex items-center gap-2 mb-3">
                                        <Lightbulb size={14} className="text-amber-500" /> Recommended Projects
                                    </h4>
                                    <div className="space-y-3">
                                        {data.projects.map((project: any, idx: number) => (
                                            <div key={idx} className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 p-4 rounded-xl group hover:shadow-md transition-all">
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <h5 className="font-bold text-amber-900 text-sm">{project.title || project}</h5>
                                                    {project.difficulty && (
                                                        <span className="text-[9px] font-black uppercase text-amber-600 bg-white px-2 py-0.5 rounded-md border border-amber-100">{project.difficulty}</span>
                                                    )}
                                                </div>
                                                <p className="text-slate-600 text-[12px] leading-relaxed italic">
                                                    {project.description || 'Recommended project to build your portfolio.'}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── Tab: Skills ── */}
                    {activeTab === 'skills' && (
                        <div className="space-y-5">
                            {/* Current Skills */}
                            <div>
                                <h4 className="font-bold text-emerald-700 text-xs flex items-center gap-2 mb-3">
                                    <CheckCircle2 size={14} /> Skills Found in Resume
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {(data.skills || []).map((s: string) => (
                                        <span key={s} className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1.5">
                                            <Star size={10} className="text-emerald-500 fill-emerald-500" /> {s}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Missing Skills */}
                            {data.missing_skills?.length > 0 && (
                                <div>
                                    <h4 className="font-bold text-rose-700 text-xs flex items-center gap-2 mb-3">
                                        <XCircle size={14} /> Critical Missing Skills
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {(data.missing_skills || []).map((s: string) => (
                                            <span key={s} className="px-3 py-1.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-full flex items-center gap-1.5">
                                                <XCircle size={10} className="text-rose-400" /> {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* 🔥 Suggested Skills to Learn */}
                            {data.suggested_skills?.length > 0 && (
                                <div className="bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-200 rounded-2xl p-4">
                                    <h4 className="font-bold text-indigo-700 text-xs flex items-center gap-2 mb-3">
                                        <Zap size={14} className="text-indigo-500" /> Suggested Skills to Learn Next
                                        <span className="ml-auto px-2 py-0.5 bg-indigo-200 text-indigo-800 rounded-full text-[10px] font-extrabold">AI Pick</span>
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {(data.suggested_skills || []).map((s: string, idx: number) => (
                                            <span key={s} className="px-3 py-1.5 bg-white border border-indigo-200 text-indigo-700 text-xs font-bold rounded-full flex items-center gap-1.5 shadow-sm hover:border-indigo-400 hover:shadow-indigo-100 hover:shadow-md transition-all cursor-default">
                                                <span className="w-4 h-4 bg-indigo-100 rounded-full text-[9px] flex items-center justify-center font-extrabold text-indigo-600">{idx + 1}</span>
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-indigo-500 text-[11px] mt-3 flex items-center gap-1.5">
                                        <BookOpen size={11} /> These are the highest-impact skills for your domain in 2024–25
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── Tab: Roadmap ── */}
                    {activeTab === 'roadmap' && (
                        <div className="space-y-3">
                            <h4 className="font-bold text-slate-700 text-xs flex items-center gap-2 mb-4">
                                <Map size={14} className="text-indigo-500" /> Your Personalized Learning Roadmap
                            </h4>
                            {(data.roadmap || []).map((item: any, idx: number) => (
                                <div key={idx} className="flex gap-3 items-start">
                                    <div className="flex flex-col items-center shrink-0">
                                        <div className="w-7 h-7 bg-indigo-600 text-white text-[11px] font-extrabold rounded-xl flex items-center justify-center shadow-sm shadow-indigo-200">{idx + 1}</div>
                                        {idx < (data.roadmap?.length || 0) - 1 && (
                                            <div className="w-0.5 h-6 bg-indigo-200 mt-1"></div>
                                        )}
                                    </div>
                                    <div className={`flex-1 mb-2 bg-white border border-slate-100 p-3 rounded-xl shadow-sm`}>
                                        <div className="text-[10px] font-black uppercase text-indigo-500 mb-1">{item.title || `Step ${idx + 1}`}</div>
                                        <span className="text-slate-700 text-[13px] font-bold leading-snug block mb-1">{item.topic || item}</span>
                                        {item.description && <p className="text-[11px] text-slate-500 leading-tight">{item.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer CTA */}
                <div className="px-5 pb-5">
                    <button
                        className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-sm shadow-md shadow-indigo-100"
                        onClick={() => window.location.href = '/skill-gap'}
                    >
                        <Award size={16} /> View Full Skill Gap & Roadmap <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </div>
    );
}
