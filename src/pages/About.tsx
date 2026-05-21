import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Heart, Zap, Globe, Shield } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 bg-white p-12 rounded-[40px] border border-slate-200">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 w-fit mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest">Our Story</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight leading-none">
              Empowering the <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 italic pb-1">Next Generation</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              StudyTrack was born out of a simple observation: educational institutions were struggling with fragmented data and manual processes that slowed down student development.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded in 2024, our mission is to provide a unified, intelligent, and transparent ecosystem that bridges the gap between teachers, students, and parents.
            </p>
          </motion.div>
          <div className="relative">
            <div className="bg-indigo-100 rounded-[3rem] aspect-square overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
                alt="Our Team"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-indigo-600/20 mix-blend-multiply group-hover:opacity-0 transition-opacity"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-[240px]">
               <div className="text-4xl font-black text-indigo-600 mb-2">10+</div>
               <div className="text-sm font-bold text-slate-900 uppercase tracking-wider">Years of combined expertise in EdTech</div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-slate-50 rounded-[4rem] p-12 md:p-24 mb-32 border border-slate-100">
           <div className="text-center mb-20">
              <h2 className="text-4xl font-black text-slate-900 mb-6">Our Core Values</h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">These principles guide every feature we build and every institution we serve.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { icon: Target, title: 'Precision', desc: 'Accurate data at the right time for the right decisions.' },
               { icon: Eye, title: 'Transparency', desc: 'Real-time visibility for parents and students into their growth.' },
               { icon: Shield, title: 'Security', desc: 'Enterprise-grade protection for institutional and student data.' },
               { icon: Zap, title: 'Innovation', desc: 'Continuously evolving our platform with cutting-edge tech.' },
               { icon: Heart, title: 'Empathy', desc: 'Designing tools that actually care about student wellbeing.' },
               { icon: Globe, title: 'Accessibility', desc: 'Making professional SaaS available for every level of education.' },
             ].map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm">
                    <value.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{value.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{value.desc}</p>
                </motion.div>
             ))}
           </div>
        </div>

        {/* Team CTA */}
        <div className="text-center py-20 border-y border-slate-100">
           <h2 className="text-4xl font-black text-slate-900 mb-8">Join the Revolution</h2>
           <p className="text-slate-500 text-lg mb-12 max-w-2xl mx-auto">
             We are always looking for passionate educators, designers, and developers to help us shape the future of study monitoring.
           </p>
           <button className="bg-indigo-600 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200">
             Explore Careers
           </button>
        </div>
      </div>
    </div>
  );
}
