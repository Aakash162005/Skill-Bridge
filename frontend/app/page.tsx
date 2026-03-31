'use client';

import React, { useEffect } from 'react';
import {
  ArrowRight, BrainCircuit, Target, Briefcase,
  Search, ListChecks, CheckCircle2, Navigation,
  ChevronRight, Laptop, Sparkles, UserPlus, LogIn, LayoutDashboard, Rocket, UploadCloud
} from 'lucide-react';

export default function Home() {
  // Ultra-smooth scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-slate-50 text-slate-800 font-sans">

      {/* Dynamic Background Noise & Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-200/50 blur-[100px] animate-env-glow" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-sky-200/50 blur-[100px] animate-env-glow" style={{ animationDelay: '2s' }} />
      </div>

      {/* 🧭 1. Premium Floating Navbar */}
      <div className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-6 pointer-events-none">
        <nav className="pointer-events-auto flex items-center justify-between px-6 py-3 bg-white/70 backdrop-blur-xl border border-white/40 shadow-xl shadow-slate-200/50 rounded-2xl w-full max-w-5xl transition-all duration-300">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:bg-indigo-700 transition-colors">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">SkillBridge</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#home" className="hover:text-indigo-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#why-use" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">Process</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="/login" className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors px-4 py-2 hover:bg-slate-100 rounded-lg">
              Sign In
            </a>
            <a href="/register" className="btn-primary shadow-indigo-200 px-5 py-2.5 text-sm rounded-xl">
              Get Started Free
            </a>
          </div>
        </nav>
      </div>

      {/* 🎬 2. Home Section (Hero) */}
      <section id="home" className="pt-48 pb-20 md:pt-56 md:pb-32 px-6 container mx-auto relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/80 border border-indigo-100 text-indigo-700 text-sm font-bold shadow-sm mb-8 scroll-reveal" style={{ animation: 'fadeInUp 1s ease-out' }}>
          <Rocket size={16} className="text-indigo-600" />
          The Ultimate Career Accelerator
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 leading-[1.1] max-w-4xl mx-auto scroll-reveal delay-100">
          Bridge the Gap Between <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-sky-500">
            College & Industry.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed scroll-reveal delay-200">
          An AI-powered professional platform that analyzes your skills, provides targeted learning roadmaps, and assigns real-world startup projects.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full scroll-reveal delay-300">
          <button className="btn-primary w-full sm:w-auto h-14 px-10 text-lg shadow-indigo-200">
            Start Your Journey
            <ArrowRight size={20} />
          </button>
          <button className="btn-secondary w-full sm:w-auto h-14 px-10 text-lg shadow-sm">
            See How It Works
          </button>
        </div>

        {/* Hero Interactive UI Mockup */}
        <div className="mt-20 w-full max-w-5xl mx-auto animate-float scroll-reveal delay-400 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50 z-10" />
          <div className="relative rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            {/* Browser Header */}
            <div className="h-12 border-b border-slate-100 bg-slate-50/50 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            {/* App Content Fake UI */}
            <div className="p-8 grid grid-cols-3 gap-6 opacity-60 bg-slate-50 h-96">
              <div className="col-span-1 border border-slate-200 rounded-xl bg-white p-6 shadow-sm flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 mb-4" />
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
                <div className="mt-8 space-y-3">
                  <div className="h-8 bg-slate-100 rounded w-full" />
                  <div className="h-8 bg-slate-100 rounded w-full" />
                </div>
              </div>
              <div className="col-span-2 border border-slate-200 rounded-xl bg-white p-6 shadow-sm flex flex-col gap-6">
                <div className="h-6 bg-slate-200 rounded w-1/3 mb-4" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-indigo-50 border border-indigo-100 rounded-lg p-4 flex flex-col justify-between">
                    <div className="h-4 bg-indigo-200 w-1/2 rounded" />
                    <div className="h-8 bg-indigo-300 w-1/3 rounded" />
                  </div>
                  <div className="h-24 bg-sky-50 border border-sky-100 rounded-lg p-4 flex flex-col justify-between">
                    <div className="h-4 bg-sky-200 w-1/2 rounded" />
                    <div className="h-8 bg-sky-300 w-1/3 rounded" />
                  </div>
                </div>
                <div className="flex-1 border-t border-slate-100 pt-6 mt-4">
                  <div className="h-4 bg-slate-200 rounded w-1/4 mb-4" />
                  <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                  <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                  <div className="h-3 bg-slate-100 rounded w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 📘 3. About Section */}
      <section id="about" className="py-32 bg-white relative z-10 border-y border-slate-200/60">
        <div className="container mx-auto px-6 scroll-reveal">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-200 blur-3xl opacity-30 rounded-full" />
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Students collaborating"
                  className="rounded-3xl shadow-2xl relative z-10 object-cover aspect-square border border-slate-100"
                />
                <div className="absolute -bottom-8 -right-8 bg-white border border-slate-100 shadow-xl rounded-2xl p-6 z-20 flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <Target size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-lg">98% Success</p>
                    <p className="text-slate-500 font-medium text-sm">Placement Rate</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">About SkillBridge</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">
                Empowering the next generation of tech leaders.
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Most graduates enter the workforce with theoretical knowledge but lack the practical experience companies are desperately searching for.
                <strong className="text-slate-800"> SkillBridge changes exactly this.</strong>
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                We use advanced Artificial Intelligence to understand exactly what you know, compare it to industry standards, and put you on a personalized fast-track to employment through verifiable real-world projects.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Verified Portfolios</h4>
                    <p className="text-slate-500 text-sm">Proof over promises.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Direct Mentorship</h4>
                    <p className="text-slate-500 text-sm">Learn from the best.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 💡 4. Why We Use This Section */}
      <section id="why-use" className="py-32 relative z-10 bg-slate-50">
        <div className="container mx-auto px-6 scroll-reveal">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">The competitive advantage you've been looking for.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card group">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 transition-transform">
                <Search size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">AI Resume Analyzer</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Upload your resume and let our AI parser score your profile against actual market standards. Know exactly where you stand in seconds.
              </p>
            </div>

            <div className="feature-card group">
              <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mb-6 text-sky-600 group-hover:scale-110 transition-transform">
                <Navigation size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">Personalized Roadmaps</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Stop guessing what to learn next. Get a dynamically generated syllabus specifically tailored to bridge your unique knowledge gaps.
              </p>
            </div>

            <div className="feature-card group">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:scale-110 transition-transform">
                <Briefcase size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">Startup Micro-Tasks</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                Take on real-world assignments from verified startup partners. Prove your abilities by building products that actually ship to production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 🔄 5. How It Works Section */}
      <section id="how-it-works" className="py-32 relative z-10 bg-slate-900 text-white border-y border-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 scroll-reveal relative z-10">

          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold tracking-widest text-sky-400 uppercase mb-3">The Process</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 text-white tracking-tight">How SkillBridge Works</h3>
            <p className="text-slate-400 text-lg">A simple, transparent workflow designed to take you from a student to a highly-paid professional.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: "01", title: "Upload Resume", icon: <UploadCloud size={32} /> },
              { step: "02", title: "AI Analyzes", icon: <BrainCircuit size={32} /> },
              { step: "03", title: "Get Skill Gap", icon: <ListChecks size={32} /> },
              { step: "04", title: "Follow Route", icon: <Laptop size={32} /> },
              { step: "05", title: "Real Tasks", icon: <LayoutDashboard size={32} /> }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center relative group scroll-reveal" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-24 h-24 rounded-[2rem] bg-white border border-slate-200 flex items-center justify-center mb-6 text-slate-500 shadow-xl shadow-slate-200/50 group-hover:text-indigo-600 group-hover:-translate-y-2 transition-all duration-300 z-10 relative">
                  {item.icon}
                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-indigo-600 border-4 border-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-xl">
                    {item.step}
                  </div>
                </div>
                <h4 className="font-bold text-white text-lg">{item.title}</h4>
                {i < 4 && (
                  <div className="hidden md:flex absolute top-12 left-[65%] w-[70%] items-center justify-center -z-10 text-slate-700">
                    <ChevronRight size={32} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🚀 6. Call-To-Action */}
      <section className="py-32 relative z-10 bg-white">
        <div className="container mx-auto px-6 scroll-reveal">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-900/20 border border-indigo-500/30">
            {/* Visual flares */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-400/20 blur-[80px] rounded-full pointer-events-none" />

            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight relative z-10 max-w-3xl mx-auto leading-tight">
              Ready to land your dream job in tech?
            </h2>
            <p className="text-indigo-100 text-xl mb-12 relative z-10 max-w-2xl mx-auto">
              Join thousands of students who have accelerated their careers with SkillBridge. The journey starts with a single click.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
              <button className="bg-white text-indigo-700 font-bold px-10 py-4 rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 hover:bg-slate-50 transition-all text-lg flex items-center justify-center gap-2">
                Join SkillBridge Now
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 🧾 7. Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 relative z-10 text-slate-600">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <Sparkles size={16} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-900">SkillBridge</span>
              </div>
              <p className="text-slate-500 text-sm max-w-sm leading-relaxed mb-6">
                Analyzing skills, bridging gaps, and providing real-world experience to create the ultimate industry-ready generation.
              </p>
              <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:bg-indigo-100 hover:text-indigo-600 transition-colors font-bold">X</button>
                <button className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:bg-indigo-100 hover:text-indigo-600 transition-colors font-bold">in</button>
                <button className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center hover:bg-indigo-100 hover:text-indigo-600 transition-colors font-bold">ig</button>
              </div>
            </div>

            <div>
              <h4 className="text-slate-900 font-bold mb-4">Quick Links</h4>
              <div className="flex flex-col gap-3 text-sm font-medium">
                <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
                <a href="#why-use" className="hover:text-indigo-600 transition-colors">Features</a>
                <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How it Works</a>
                <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
              </div>
            </div>

            <div>
              <h4 className="text-slate-900 font-bold mb-4">Legal</h4>
              <div className="flex flex-col gap-3 text-sm font-medium">
                <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-slate-200 font-medium text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} SkillBridge Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
