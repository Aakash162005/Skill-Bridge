'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home, UploadCloud, Target, Map, Lightbulb, Briefcase,
    User, LogOut, Zap
} from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-[260px] bg-white border-r border-slate-200 flex-col hidden md:flex shrink-0 z-20 shadow-sm relative">
            <Link href="/dashboard" className="h-16 flex items-center gap-3 px-6 border-b border-slate-100 mb-4 hover:bg-slate-50 transition-colors">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
                    <Zap size={16} />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">SkillBridge</span>
            </Link>

            <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto w-full">
                <SidebarItem icon={<Home size={20} />} label="Dashboard" href="/dashboard" active={pathname === '/dashboard'} />
                <SidebarItem icon={<UploadCloud size={20} />} label="Upload Resume" href="/upload" active={pathname === '/upload'} />
                <SidebarItem icon={<Target size={20} />} label="Skill Gap" href="/skill-gap" active={pathname === '/skill-gap'} />
                <SidebarItem icon={<Map size={20} />} label="Roadmap" href="/roadmap" active={pathname === '/roadmap'} />
                <SidebarItem icon={<Lightbulb size={20} />} label="Projects" href="/projects" active={pathname === '/projects'} />
                <SidebarItem icon={<Briefcase size={20} />} label="Tasks" href="/tasks" active={pathname === '/tasks'} />

                <div className="pt-8 pb-4">
                    <p className="px-4 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Account</p>
                    <SidebarItem icon={<User size={20} />} label="Profile" href="/profile" active={pathname === '/profile'} />
                    <SidebarItem icon={<LogOut size={20} />} label="Logout" href="/login" isDanger />
                </div>
            </nav>
        </aside>
    );
}

function SidebarItem({ icon, label, href, active = false, isDanger = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean, isDanger?: boolean }) {
    let baseClasses = "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm w-full";
    if (active) {
        baseClasses += " bg-indigo-50/80 text-indigo-700 border border-indigo-100 shadow-sm";
    } else if (isDanger) {
        baseClasses += " text-rose-500 hover:bg-rose-50 hover:text-rose-600";
    } else {
        baseClasses += " text-slate-500 hover:bg-slate-100 hover:text-slate-800";
    }

    return (
        <Link href={href} className={baseClasses}>
            {icon}
            <span>{label}</span>
        </Link>
    );
}
