import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { FEATURES } from '../constants';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, Star, Users, School, CheckCircle2, GraduationCap } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [emailInput, setEmailInput] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    localStorage.setItem('registered_email', emailInput);
    navigate('/dashboard');
  };

  return (
    <div className="w-full flex-grow flex flex-col h-full bg-slate-50">
      {/* Main Hero Section */}
      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden min-h-screen lg:h-[calc(100vh-112px)]">
        {/* Text Column */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center gap-8 bg-white border-r border-slate-200">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 w-fit">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Unified SaaS Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-slate-900 tracking-tight">
              Capture Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 italic pb-1">Academic</span> Journey.
            </h1>
            
            <p className="text-lg text-slate-600 max-w-[480px] leading-relaxed">
              StudyTrack centralizes student progress, track real-time analytics, and bridge the gap between teachers, students, and parents with a single, cloud-based solution.
            </p>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&auto=format&fit=crop'
                ].map((url, i) => (
                  <img key={i} src={url} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 object-cover" />
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-slate-900">1,200+</span> Institutions enrolled this semester
              </p>
            </div>
            
            <form onSubmit={handleRegister} className="mt-8 max-w-md w-full">
              <div className="relative flex items-center">
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Email institusi Anda / Institutional Email" 
                  className="w-full h-16 pl-6 pr-32 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-slate-900 font-medium placeholder:text-slate-400 text-sm"
                  required
                />
                <button type="submit" className="absolute right-2 h-12 px-6 bg-indigo-600 text-white rounded-full font-bold text-xs hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 uppercase tracking-widest whitespace-nowrap">
                  DAFTAR
                </button>
              </div>
              <p className="mt-4 text-xs text-slate-400 font-medium px-6">
                Join 1,200+ Institutions. No credit card required.
              </p>
            </form>
          </motion.div>

          {/* Feature Bento Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 mb-4 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <LucideIcons.BarChart3 className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Real-time Analytics</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Detailed performance metrics for every student action.</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 mb-4 bg-orange-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <LucideIcons.CheckCircle2 className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Digital Attendance</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Seamless tracking systems with automated reporting.</p>
            </div>
          </div>
        </div>

        {/* Image Column */}
        <div className="w-full lg:w-1/2 p-6 lg:p-12 h-[500px] lg:h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-full rounded-[40px] bg-slate-200 overflow-hidden relative border border-slate-300 shadow-2xl"
          >
            {/* Background Image: Students capturing a moment */}
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
              alt="Students collaborating"
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
            />
            
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/60 to-transparent"></div>
            
            {/* Artistic Camera UI Concept */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative flex flex-col items-center">
                <motion.div 
                   animate={{ y: [0, -10, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="w-48 h-32 md:w-64 md:h-44 bg-slate-900/40 backdrop-blur-md rounded-3xl border-2 border-white/20 flex items-center justify-center relative"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 md:border-8 border-white/10 bg-gradient-to-br from-white/10 to-transparent shadow-inner flex items-center justify-center">
                     <LucideIcons.Camera className="text-white/40 w-10 h-10" />
                  </div>
                  <div className="absolute -top-1 md:-top-2 right-6 md:right-8 w-8 h-4 md:w-12 md:h-6 bg-white/20 rounded-t-lg"></div>
                </motion.div>
                <div className="mt-8 text-center max-w-[280px]">
                  <p className="text-white/90 font-medium text-sm px-4 drop-shadow-lg">
                    Capturing Student Milestones & Real-time Progress Visualizations
                  </p>
                </div>
              </div>
            </div>

            {/* Overlay Stats UI */}
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/70 uppercase tracking-widest font-bold mb-1">Overall Engagement</span>
                  <span className="text-3xl font-bold text-white">98.4%</span>
                </div>
                <div className="w-32 h-12 flex items-end gap-1.5">
                   {[40, 60, 90, 50, 100].map((h, i) => (
                     <div 
                        key={i} 
                        className="flex-1 bg-white/30 rounded-sm" 
                        style={{ height: `${h}%`, opacity: (i + 1) / 5 }}
                      ></div>
                   ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
