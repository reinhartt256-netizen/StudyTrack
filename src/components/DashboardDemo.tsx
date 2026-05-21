import React, { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { 
  Users, 
  BookOpen, 
  CheckCircle, 
  Plus, 
  Search, 
  ChevronRight, 
  GraduationCap, 
  UserCheck, 
  FolderPlus, 
  Calendar, 
  Award,
  Bell,
  Sparkles,
  ArrowLeft
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  grade: number;
  attendance: 'present' | 'absent' | 'late' | 'excused';
  lastActive: string;
}

interface ClassItem {
  id: string;
  name: string;
  teacher: string;
  studentsCount: number;
  subject: string;
}

interface TaskItem {
  id: string;
  title: string;
  dueDate: string;
  status: 'active' | 'completed';
}

interface DashboardDemoProps {
  onBack: () => void;
  institutionEmail?: string;
}

export default function DashboardDemo({ onBack, institutionEmail }: DashboardDemoProps) {
  // Demo State
  const [activeTab, setActiveTab] = useState<'overview' | 'classes' | 'attendance' | 'grades'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  // Initial Seed Data
  const [classes, setClasses] = useState<ClassItem[]>([
    { id: 'c1', name: 'Grade 10-A', teacher: 'Sarah Jenkins', studentsCount: 28, subject: 'Mathematics' },
    { id: 'c2', name: 'Grade 11-B', teacher: 'David Chen', studentsCount: 32, subject: 'Physics' },
    { id: 'c3', name: 'Grade 12-C', teacher: 'Emily Watson', studentsCount: 25, subject: 'Computer Science' },
  ]);

  const [students, setStudents] = useState<Student[]>([
    { id: 's1', name: 'Adam Pratama', email: 'adam@school.edu', grade: 88, attendance: 'present', lastActive: '2 mins ago' },
    { id: 's2', name: 'Zahra Amalia', email: 'zahra@school.edu', grade: 94, attendance: 'present', lastActive: '5 mins ago' },
    { id: 's3', name: 'Bimo Nugroho', email: 'bimo@school.edu', grade: 76, attendance: 'late', lastActive: '1 hour ago' },
    { id: 's4', name: 'Cindy Lestari', email: 'cindy@school.edu', grade: 91, attendance: 'present', lastActive: 'Just now' },
    { id: 's5', name: 'Farhan Maulana', email: 'farhan@school.edu', grade: 65, attendance: 'absent', lastActive: 'Yesterday' },
  ]);

  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: 't1', title: 'Calculus Assignment #4', dueDate: 'May 28, 2026', status: 'active' },
    { id: 't2', title: 'Interactive Web Form', dueDate: 'May 30, 2026', status: 'active' },
    { id: 't3', title: 'Midterm Physics Report', dueDate: 'May 22, 2026', status: 'completed' },
  ]);

  // Form states
  const [newClassName, setNewClassName] = useState('');
  const [newClassSubject, setNewClassSubject] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');

  // Auto-notification helper
  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  // Add new Class handler
  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName || !newClassSubject) return;

    const newClass: ClassItem = {
      id: `c_${Date.now()}`,
      name: newClassName,
      teacher: 'Current Educator',
      studentsCount: 0,
      subject: newClassSubject
    };

    setClasses([newClass, ...classes]);
    setNewClassName('');
    setNewClassSubject('');
    triggerNotification(`Success: Class "${newClass.name}" created successfully!`);
  };

  // Add new Student handler
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentEmail) return;

    const gradeVal = parseInt(newStudentGrade) || 80;
    const newStud: Student = {
      id: `s_${Date.now()}`,
      name: newStudentName,
      email: newStudentEmail,
      grade: gradeVal,
      attendance: 'present',
      lastActive: 'Just now'
    };

    setStudents([newStud, ...students]);
    setNewStudentName('');
    setNewStudentEmail('');
    setNewStudentGrade('');
    triggerNotification(`Added Student: "${newStud.name}" enrolled to roster.`);
  };

  // Add new Assignment
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle || !newTaskDate) return;

    const newTask: TaskItem = {
      id: `t_${Date.now()}`,
      title: newTaskTitle,
      dueDate: newTaskDate,
      status: 'active'
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setNewTaskDate('');
    triggerNotification(`New Assignment: "${newTask.title}" is now active.`);
  };

  // Update Attendance Status
  const toggleAttendance = (studentId: string, current: Student['attendance']) => {
    const nextStatuses: Student['attendance'][] = ['present', 'late', 'absent', 'excused'];
    const idx = nextStatuses.indexOf(current);
    const nextStatus = nextStatuses[(idx + 1) % nextStatuses.length];

    setStudents(students.map(s => s.id === studentId ? { ...s, attendance: nextStatus } : s));
    triggerNotification(`Attendance updated for student.`);
  };

  // Switch task status
  const toggleTaskStatus = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === 'active' ? 'completed' : 'active' } : t));
    triggerNotification(`Task status updated.`);
  };

  // Search filtered students
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="demo-dashboard-container" className="pt-24 pb-16 px-6 lg:px-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation & Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <button 
              onClick={onBack} 
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold text-sm hover:translate-x-[-4px] transition-all mb-3 group"
            >
              <ArrowLeft size={16} className="group-hover:scale-110" /> Back to Landing Page
            </button>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              StudyTrack Live Dashboard <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-bold">Institution Demo</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Active Session: {institutionEmail ? `Authorized for ${institutionEmail}` : 'Trial Administrator Profile'}
            </p>
          </div>
          
          {/* Quick-stats tabs */}
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm self-start">
            {(['overview', 'classes', 'attendance', 'grades'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all ${
                  activeTab === tab 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-500 hover:text-indigo-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Live Notification Bar */}
        {notification && (
          <div className="mb-6 bg-indigo-950 text-white px-6 py-3.5 rounded-2xl flex items-center justify-between shadow-xl animate-bounce">
            <span className="text-sm font-semibold flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-400" />
              {notification}
            </span>
            <button className="text-xs text-white/60 hover:text-white" onClick={() => setNotification(null)}>Dismiss</button>
          </div>
        )}

        {/* ==================== TAB: OVERVIEW ==================== */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Stats Cards Row */}
            <div className="col-span-1 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                  <Users size={24} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{students.length}</div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Enrolled Students</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                  <BookOpen size={24} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{classes.length}</div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Active Classrooms</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">
                    {Math.round((students.filter(s => s.attendance === 'present').length / students.length) * 100)}%
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Today's Attendance</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600">
                  <Award size={24} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">
                    {Math.round(students.reduce((acc, curr) => acc + curr.grade, 0) / students.length)}
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Average Score</div>
                </div>
              </div>
            </div>

            {/* Middle: Active Classroom Lists */}
            <div className="col-span-1 lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900">Active Roster & Attendance</h2>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search student..." 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                    />
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-4">Student</th>
                        <th className="py-4">Email</th>
                        <th className="py-4">Daily Attendance</th>
                        <th className="py-4">Performance Score</th>
                        <th className="py-4">Activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((stud) => (
                        <tr key={stud.id} className="border-b border-slate-150 hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs flex items-center justify-center border border-indigo-100">
                              {stud.name.charAt(0)}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-900">{stud.name}</div>
                              <div className="text-[10px] text-slate-400">Class A-1</div>
                            </div>
                          </td>
                          <td className="py-4 text-xs text-slate-500">{stud.email}</td>
                          <td className="py-4">
                            <button
                              onClick={() => toggleAttendance(stud.id, stud.attendance)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border transition-all ${
                                stud.attendance === 'present' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                stud.attendance === 'late' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                stud.attendance === 'absent' ? 'bg-red-50 text-red-700 border-red-200' :
                                'bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              {stud.attendance}
                            </button>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden max-w-[80px]">
                                <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${stud.grade}%` }}></div>
                              </div>
                              <span className="text-xs font-bold text-slate-800">{stud.grade}%</span>
                            </div>
                          </td>
                          <td className="py-4 text-xs text-slate-400">{stud.lastActive}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Side: Quick Creators & Task Manager */}
            <div className="col-span-1 space-y-8">
              
              {/* Task board */}
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Calendar size={18} className="text-indigo-600" /> Active Assignments
                </h2>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div 
                      key={task.id} 
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                        task.status === 'completed' 
                          ? 'bg-slate-50/50 border-slate-100 opacity-60' 
                          : 'bg-indigo-50/20 border-indigo-100/50'
                      }`}
                    >
                      <div>
                        <div className={`text-sm font-bold ${task.status === 'completed' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                          {task.title}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">Due: {task.dueDate}</div>
                      </div>
                      <button 
                        onClick={() => toggleTaskStatus(task.id)}
                        className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                          task.status === 'completed' 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : 'border-slate-300 hover:border-indigo-600'
                        }`}
                      >
                        {task.status === 'completed' && <CheckCircle size={14} />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick statistics checklist */}
              <div className="bg-indigo-950 text-white p-8 rounded-[32px] transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/35 rounded-full blur-2xl"></div>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <Sparkles size={16} className="text-indigo-400" /> Complete Sync Mode
                </h3>
                <p className="text-xs text-indigo-200/80 leading-relaxed mb-6">
                  Instantly synchronize academic achievements directly with parents and school admin boards via decentralized cloud networks.
                </p>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                  <div className="text-xs uppercase tracking-widest text-indigo-300 font-bold mb-1">Live Database Connection</div>
                  <div className="text-sm font-mono text-emerald-400">STATUS: VERIFIED (FIREBASE)</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: CLASSES ==================== */}
        {activeTab === 'classes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {classes.map((cls) => (
                  <div key={cls.id} className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">{cls.subject}</span>
                        <h4 className="text-xl font-bold text-slate-900 mt-1">{cls.name}</h4>
                      </div>
                      <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg text-xs font-bold">
                        {cls.studentsCount} Students
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-6 font-medium">Instructor: {cls.teacher}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1">
                        Active Stream Access <ChevronRight size={12} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Class Creator Form */}
            <div className="col-span-1">
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <FolderPlus size={20} className="text-indigo-600" /> Create Digital Class
                </h3>
                <form onSubmit={handleCreateClass} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Classroom Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Grade 12-A Sci-Tech" 
                      value={newClassName}
                      onChange={e => setNewClassName(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Subject Specialty</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Mathematics" 
                      value={newClassSubject}
                      onChange={e => setNewClassSubject(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-sm font-medium"
                      required
                    />
                  </div>
                  <button className="w-full h-12 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-indigo-100">
                    <Plus size={16} /> Deploy New Classroom
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: ATTENDANCE ==================== */}
        {activeTab === 'attendance' && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Attendance Log Control</h2>
                <p className="text-xs text-slate-400 mt-1">Live digital logging dashboard for present student roster.</p>
              </div>
            </div>

            <div className="space-y-4">
              {students.map((student) => (
                <div key={student.id} className="p-4 rounded-2xl border border-slate-100 flex items-center justify-between flex-wrap gap-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{student.name}</div>
                      <div className="text-xs text-slate-400">{student.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {(['present', 'late', 'absent', 'excused'] as const).map((statusValue) => (
                      <button
                        key={statusValue}
                        onClick={() => {
                          setStudents(students.map(s => s.id === student.id ? { ...s, attendance: statusValue } : s));
                          triggerNotification(`Updated attendance for ${student.name} to ${statusValue}.`);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                          student.attendance === statusValue
                            ? statusValue === 'present' ? 'bg-emerald-600 text-white border-emerald-600' :
                              statusValue === 'late' ? 'bg-amber-500 text-white border-amber-500' :
                              statusValue === 'absent' ? 'bg-red-600 text-white border-red-600' :
                              'bg-slate-700 text-white border-slate-700'
                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {statusValue}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB: GRADES ==================== */}
        {activeTab === 'grades' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Student Gradebook & Target Charts</h2>
              
              <div className="space-y-6">
                {students.map((student) => (
                  <div key={student.id} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-bold text-slate-800">{student.name}</span>
                      <span className={`font-bold px-2.5 py-0.5 rounded text-xs ${
                        student.grade >= 85 ? 'text-emerald-600 bg-emerald-50' : 
                        student.grade >= 75 ? 'text-indigo-600 bg-indigo-50' : 'text-rose-600 bg-rose-50'
                      }`}>{student.grade} / 100</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden relative">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          student.grade >= 85 ? 'bg-emerald-500' : 
                          student.grade >= 75 ? 'bg-indigo-500' : 'bg-rose-500'
                        }`} 
                        style={{ width: `${student.grade}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Enroller */}
            <div className="col-span-1">
              <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <UserCheck size={20} className="text-indigo-600" /> Enroll New Student
                </h3>
                <form onSubmit={handleAddStudent} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Student Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Maria Clara" 
                      value={newStudentName}
                      onChange={e => setNewStudentName(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Institutional Email</label>
                    <input 
                      type="email" 
                      placeholder="e.g. maria@school.edu" 
                      value={newStudentEmail}
                      onChange={e => setNewStudentEmail(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-sm font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Starting Grade %</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 85" 
                      value={newStudentGrade}
                      onChange={e => setNewStudentGrade(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 text-sm font-medium"
                      min="0"
                      max="100"
                    />
                  </div>
                  <button className="w-full h-12 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-indigo-100">
                    <Plus size={16} /> Save & Register Student
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
