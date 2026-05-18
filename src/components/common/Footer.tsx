import React from 'react';
import { GraduationCap, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" className="h-12 border-t border-slate-200 bg-white flex items-center justify-between px-12 shrink-0">
      <div className="flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
        <span>01. Dashboard</span>
        <span>02. Management</span>
        <span>03. Attendance</span>
        <span>04. Analytics</span>
      </div>
      <div className="text-xs text-slate-500 font-medium">
        &copy; {new Date().getFullYear()} StudyTrack SaaS Solutions. All rights reserved.
      </div>
    </footer>
  );
}
