'use client';

import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Sparkles, Briefcase, GraduationCap } from 'lucide-react';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'student' | 'professional'>('student');

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden text-slate-900 font-sans">

            {/* Background Decorators */}
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-200/40 blur-[120px] animate-env-glow pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-sky-200/40 blur-[120px] animate-env-glow pointer-events-none" style={{ animationDelay: '2s' }} />

            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 mb-4">
                    <Sparkles size={24} />
                </div>
                <h2 className="text-center text-3xl font-extrabold text-slate-900 tracking-tight">
                    Create your account
                </h2>
                <p className="mt-2 text-center text-sm text-slate-600 bg-white/50 px-4 py-1.5 rounded-full border border-slate-100 backdrop-blur-md">
                    Already have an account?{' '}
                    <a href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                        Log in here
                    </a>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-white py-8 px-4 shadow-2xl shadow-slate-200 sm:rounded-3xl sm:px-10 border border-slate-100">

                    <form className="space-y-5" action="#" method="POST">

                        {/* Role Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                I am a...
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('student')}
                                    className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${role === 'student'
                                            ? 'border-indigo-500 bg-indigo-50/50 text-indigo-700 shadow-sm shadow-indigo-100'
                                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                                        }`}
                                >
                                    <GraduationCap className={`w-6 h-6 mb-2 ${role === 'student' ? 'text-indigo-600' : 'text-slate-400'}`} />
                                    <span className="text-sm font-bold">Student</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('professional')}
                                    className={`flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${role === 'professional'
                                            ? 'border-sky-500 bg-sky-50/50 text-sky-700 shadow-sm shadow-sky-100'
                                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                                        }`}
                                >
                                    <Briefcase className={`w-6 h-6 mb-2 ${role === 'professional' ? 'text-sky-600' : 'text-slate-400'}`} />
                                    <span className="text-sm font-bold">Professional</span>
                                </button>
                            </div>
                        </div>

                        {/* Name Input */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
                                Full Name
                            </label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors text-slate-900 bg-slate-50/50"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                                Email address
                            </label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors text-slate-900 bg-slate-50/50"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                                Password
                            </label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="appearance-none block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors text-slate-900 bg-slate-50/50"
                                    placeholder="Create a strong password"
                                />
                            </div>
                            <p className="mt-2 text-xs text-slate-500">
                                Must be at least 8 characters long.
                            </p>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3 px-4 mt-2 border border-transparent rounded-xl shadow-lg shadow-indigo-600/20 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:-translate-y-0.5"
                            >
                                Create Account
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </button>
                        </div>

                        <p className="text-center text-xs text-slate-500 mt-4">
                            By registering, you agree to our <a href="#" className="text-indigo-600 font-semibold hover:underline">Terms of Service</a> and <a href="#" className="text-indigo-600 font-semibold hover:underline">Privacy Policy</a>.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
