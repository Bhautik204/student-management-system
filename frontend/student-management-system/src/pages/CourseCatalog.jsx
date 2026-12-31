import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    X, AlertTriangle, BookOpen, Users, Clock, Award,
    Info, Sparkles, LogIn, Search, Filter, ChevronRight,
    MapPin, Calendar, Book, GraduationCap, Download, Archive, RefreshCcw, Shield
} from 'lucide-react';

import Layout from '../components/Layout';
import {
    getAllCourses, createCourse, updateCourse, deleteCourse, toggleArchive
} from '../api/courseService';
import { enrollStudent } from '../api/enrollmentService';
import { getAllStudents } from '../api/studentService';
import { useAuth } from '../context/AuthProvider';

// ─── Constants ───────────────────────────────────────────────────────────────

const DEPARTMENTS = [
    'All', 'Computer Science', 'Biology', 'Mathematics',
    'Physics', 'Chemistry', 'Economics',
];
const STATUSES = ['All', 'ACTIVE', 'FULL', 'UPCOMING', 'ARCHIVED'];
const STATUS_STYLES = {
    ACTIVE: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    FULL: 'bg-rose-50 text-rose-700 border border-rose-200',
    UPCOMING: 'bg-amber-50 text-amber-700 border border-amber-200',
    ARCHIVED: 'bg-slate-100 text-slate-500 border border-slate-200',
};

const ITEMS_PER_PAGE = 6;

const EMPTY_FORM = {
    title: '',
    subtitle: '',
    department: 'Computer Science',
    instructorName: '',
    instructorInitials: '',
    credits: '3',
    status: 'ACTIVE',
    capacity: '30',
    schedule: '',
    location: '',
    description: '',
    bannerGradient: 'from-blue-600 to-indigo-700',
    courseCode: '',
};

// ─── Sub-Components ──────────────────────────────────────────────────────────

function Toast({ toasts, onDismiss }) {
    return (
        <div className="fixed top-8 right-8 z-[100] flex flex-col gap-4 pointer-events-none">
            {toasts.map(t => (
                <div key={t.id} className={`pointer-events-auto flex items-center gap-4 px-6 py-4 rounded-[1.5rem] shadow-2xl border backdrop-blur-md animate-in slide-in-from-right duration-300 ${t.type === 'success' ? 'bg-emerald-50/90 border-emerald-100 text-emerald-900 shadow-emerald-500/10' : 'bg-rose-50/90 border-rose-100 text-rose-900 shadow-rose-500/10'}`}>
                    <div className={`p-2 rounded-xl ${t.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {t.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
                    </div>
                    <span className="text-sm font-bold tracking-tight">{t.message}</span>
                    <button onClick={() => onDismiss(t.id)} className="ml-2 p-1 hover:bg-black/5 rounded-lg transition-colors"><X size={16} /></button>
                </div>
            ))}
        </div>
    );
}

function ConfirmModal({ course, onConfirm, onCancel, isDeleting }) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onCancel} />
            <div className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-10 animate-in zoom-in-95 duration-300 border border-slate-100">
                <div className="w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center text-rose-500 mb-8 mx-auto border-4 border-white shadow-xl">
                    <Trash2 size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 text-center mb-4 tracking-tight">Vanish Course?</h3>
                <p className="text-slate-500 text-center text-sm font-medium leading-relaxed mb-10">
                    Are you certain you wish to purge <span className="font-bold text-slate-900">"{course.title}"</span>? This action is absolute and cannot be reversed by normal system protocols.
                </p>
                <div className="flex gap-4">
                    <button onClick={onCancel} className="flex-1 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all active:scale-95">
                        Abort
                    </button>
                    <button onClick={onConfirm} disabled={isDeleting} className="flex-1 py-4 bg-rose-500 hover:bg-rose-600 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all active:scale-95 shadow-lg shadow-rose-500/20 disabled:opacity-50">
                        {isDeleting ? 'Purging…' : 'Confirm Purge'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function CourseFormPanel({ title, initial, onSave, onCancel, isSubmitting }) {
    const [form, setForm] = useState(initial);

    return (
        <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-2xl">
                <div className="px-10 py-8 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">Course Meta-Data Entry</p>
                    </div>
                    <button onClick={onCancel} className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400"><X size={20} /></button>
                </div>
                <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div className="space-y-2 group">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Title</label>
                            <input
                                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                placeholder="e.g. Quantum Algorithms Mastery"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Course Code</label>
                            <input
                                value={form.courseCode} onChange={e => setForm({ ...form, courseCode: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all uppercase"
                                placeholder="CS-404"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Credits</label>
                                <input
                                    type="number" value={form.credits} onChange={e => setForm({ ...form, credits: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Capacity</label>
                                <input
                                    type="number" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department Cluster</label>
                            <select
                                value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all appearance-none cursor-pointer"
                            >
                                {DEPARTMENTS.slice(1).map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lead Instructor Name</label>
                            <input
                                value={form.instructorName} onChange={e => setForm({ ...form, instructorName: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                placeholder="Dr. Julian Casablancas"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Schedule Slot</label>
                            <input
                                value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                placeholder="Tue/Thu • 10:00 AM - 11:30 AM"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Physical Location</label>
                            <input
                                value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all"
                                placeholder="Engineering Hall, Room 302"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Status</label>
                            <select
                                value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/30 transition-all appearance-none cursor-pointer"
                            >
                                {STATUSES.slice(1).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="px-10 pb-10 flex gap-4">
                    <button onClick={onCancel} className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all">Cancel Entry</button>
                    <button onClick={() => onSave(form)} disabled={isSubmitting} className="flex-[2] py-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-slate-900/10 disabled:opacity-50">
                        {isSubmitting ? 'Processing Node…' : 'Sync to Directory'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function CourseDetailsSidebar({ course, isOpen, onClose, students, onEnroll, isEnrolling }) {
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const fillPct = course && course.capacity > 0 ? Math.round(((course.enrolled ?? 0) / course.capacity) * 100) : 0;

    if (!course) return null;

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[80] transition-opacity animate-in fade-in duration-500" onClick={onClose} />
            )}
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[90] transform transition-transform duration-500 ease-in-out border-l border-slate-100 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {/* Banner */}
                <div className={`h-56 shrink-0 bg-gradient-to-br ${course.bannerGradient || 'from-blue-600 to-indigo-700'} p-10 relative flex flex-col justify-end text-white overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
                    <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-black/10 hover:bg-white text-white hover:text-slate-900 rounded-xl backdrop-blur-md transition-all">
                        <X size={20} />
                    </button>
                    <div className="flex items-center gap-2 text-[10px] font-black tracking-[0.2em] uppercase opacity-70 mb-3">
                        <BookOpen size={12} /> {course.courseCode || 'N/A'}
                    </div>
                    <h2 className="text-2xl font-black leading-tight tracking-tight">{course.title}</h2>
                    <p className="text-white/60 text-sm font-medium mt-1">{course.subtitle || 'Academic Offering Detail'}</p>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Users size={12} className="text-indigo-500" /> Enrollment</p>
                            <p className="text-xl font-black text-slate-900 tracking-tight">{course.enrolled ?? 0} <span className="text-slate-300 font-bold text-xs ml-1">/ {course.capacity}</span></p>
                            <div className="h-1.5 bg-slate-200 mt-3 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-700 shadow-sm" style={{ width: `${Math.min(fillPct, 100)}%` }} />
                            </div>
                        </div>
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Award size={12} className="text-amber-500" /> Credits</p>
                            <p className="text-xl font-black text-slate-900 tracking-tight">{course.credits} <span className="text-slate-300 font-bold text-xs ml-1">CR</span></p>
                            <div className="h-1.5 bg-slate-200 mt-3 rounded-full overflow-hidden opacity-0" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Designated Faculty</h4>
                        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/20 border-2 border-white">
                                {course.instructorInitials || '??'}
                            </div>
                            <div>
                                <p className="text-sm font-black text-slate-900">{course.instructorName}</p>
                                <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mt-0.5">{course.department}</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Logistics & Location</h4>
                        <div className="space-y-3 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400"><Clock size={16} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule</p>
                                    <p className="text-xs font-bold text-slate-700">{course.schedule || 'To Be Announced'}</p>
                                </div>
                            </div>
                            <div className="h-px bg-slate-50 mx-2" />
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400"><MapPin size={16} /></div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Venue</p>
                                    <p className="text-xs font-bold text-slate-700">{course.location || 'Central Campus'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between ml-1">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Academic Roadmap</h4>
                            <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-500 border border-slate-200 uppercase tracking-tighter italic">Syllabus v1.0</span>
                        </div>

                        <div className="space-y-4">
                            {course.syllabusJson ? (
                                (() => {
                                    try {
                                        const syllabus = typeof course.syllabusJson === 'string'
                                            ? JSON.parse(course.syllabusJson)
                                            : course.syllabusJson;

                                        return syllabus.map((unit, idx) => (
                                            <div key={idx} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-white hover:shadow-2xl hover:border-indigo-100 transition-all duration-500">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-10 h-10 shrink-0 bg-white rounded-2xl flex items-center justify-center text-indigo-600 font-black text-xs border border-slate-100 group-hover:border-indigo-200 group-hover:scale-110 transition-all shadow-sm">
                                                        {idx + 1}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h5 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-2 tracking-tight">{unit.title}</h5>
                                                        <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3 group-hover:line-clamp-none transition-all">
                                                            {unit.description || unit.content}
                                                        </p>
                                                        {unit.duration && (
                                                            <div className="flex items-center gap-2 mt-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                                                <Clock size={12} /> {unit.duration}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ));
                                    } catch (e) {
                                        return <p className="text-xs text-slate-400 italic p-4 text-center border-2 border-dashed border-slate-100 rounded-2xl">Structured syllabus data is currently being indexed…</p>;
                                    }
                                })()
                            ) : (
                                <div className="p-10 text-center space-y-4">
                                    <div className="p-5 bg-slate-50 rounded-2xl inline-block text-slate-200"><Book size={40} /></div>
                                    <p className="text-xs text-slate-400 font-medium italic">Detailed syllabus node not found for this offering.</p>
                                </div>
                            )}
                        </div>

                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 relative">
                            <Info size={14} className="absolute top-4 right-4 text-slate-200" />
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Abstract</p>
                            <p className="text-sm text-slate-600 leading-relaxed font-medium italic">
                                "{course.description || 'No detailed abstract available for this academic offering.'}"
                            </p>
                        </div>
                    </div>

                    {/* Quick Enrollment Card */}
                    <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/40 relative overflow-hidden group">
                        <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-all" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <Sparkles size={18} className="text-indigo-400 animate-pulse" />
                                <span className="text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em]">Priority Enrollment</span>
                            </div>
                            <p className="text-xs text-slate-400 font-medium mb-8 leading-relaxed">Map a student node to this academic offering with instant synchronization.</p>

                            <div className="space-y-4">
                                <select
                                    value={selectedStudentId}
                                    onChange={(e) => setSelectedStudentId(e.target.value)}
                                    className="w-full bg-white/10 border border-white/10 rounded-2xl py-4 px-5 text-xs font-bold outline-none focus:bg-white focus:text-slate-900 transition-all appearance-none cursor-pointer"
                                >
                                    <option value="" className="text-slate-900">Select Target Student…</option>
                                    {students.map(s => (
                                        <option key={s.id} value={s.id} className="text-slate-900">{s.name} (ID: #{s.id})</option>
                                    ))}
                                </select>

                                <button
                                    disabled={!selectedStudentId || isEnrolling || course.status === 'FULL'}
                                    onClick={() => { onEnroll(course.id, selectedStudentId); setSelectedStudentId(''); }}
                                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-indigo-600/20"
                                >
                                    {isEnrolling ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
                                    {course.status === 'FULL' ? 'Quota Reached' : 'Activate Enrollment'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CourseCatalog() {
    const [searchParams, setSearchParams] = useSearchParams();
    const viewType = searchParams.get('view') || 'grid';
    const activeDept = searchParams.get('dept') || 'All';
    const activeStatus = searchParams.get('status') || 'All';
    const currentPage = parseInt(searchParams.get('page') || '1', 10) || 1;

    const { user } = useAuth();
    const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

    const [courses, setCourses] = useState([]);
    const [students, setStudents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    const [showAdd, setShowAdd] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [activeDetailsId, setActiveDetailsId] = useState(null);

    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isArchiving, setIsArchiving] = useState(false);
    const [isEnrolling, setIsEnrolling] = useState(false);

    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4500);
    }, []);
    const dismissToast = id => setToasts(prev => prev.filter(t => t.id !== id));

    const fetchData = useCallback(async () => {
        try {
            setIsLoading(true);
            setFetchError(null);
            const [cData, sData] = await Promise.all([
                getAllCourses({ department: activeDept, status: activeStatus }),
                getAllStudents()
            ]);
            setCourses(cData);
            setStudents(sData);
        } catch (err) {
            setFetchError('Catalog node failed to respond. Retrying handshake recommended.');
        } finally {
            setIsLoading(false);
        }
    }, [activeDept, activeStatus]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const updateParams = (updates) => {
        const p = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([k, v]) => v === null ? p.delete(k) : p.set(k, v));
        setSearchParams(p);
    };

    const filteredCourses = useMemo(() => {
        const q = (searchParams.get('q') || '').toLowerCase();
        if (!q) return courses;
        return courses.filter(c =>
            c.title.toLowerCase().includes(q) ||
            (c.courseCode || '').toLowerCase().includes(q) ||
            c.instructorName.toLowerCase().includes(q) ||
            c.department.toLowerCase().includes(q)
        );
    }, [courses, searchParams]);

    const paginatedCourses = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredCourses.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredCourses, currentPage]);

    const activeDetailsCourse = useMemo(() =>
        filteredCourses.find(c => c.id === activeDetailsId),
        [filteredCourses, activeDetailsId]
    );

    const handleCreate = async (form) => {
        try {
            setIsCreating(true);
            const created = await createCourse({
                ...form,
                credits: form.credits ? Number(form.credits) : null,
                capacity: form.capacity ? Number(form.capacity) : null,
            });
            setCourses(prev => [created, ...prev]);
            setShowAdd(false);
            addToast(`Offering "${created.title}" successfully indexed.`);
        } catch (err) {
            addToast('Backend rejected node creation.', 'error');
        } finally {
            setIsCreating(false);
        }
    };

    const handleUpdate = async (form) => {
        try {
            setIsUpdating(true);
            const updated = await updateCourse(editTarget.id, {
                ...form,
                credits: form.credits ? Number(form.credits) : null,
                capacity: form.capacity ? Number(form.capacity) : null,
            });
            setCourses(prev => prev.map(c => c.id === updated.id ? updated : c));
            setEditTarget(null);
            addToast(`Data update for "${updated.title}" solidified.`);
        } catch (err) {
            addToast('Sync failed during update operation.', 'error');
        } finally {
            setIsUpdating(false);
        }
    };

    const handleArchiveToggle = async (course) => {
        try {
            setIsArchiving(true);
            const newArchived = !course.archived;
            await toggleArchive(course.id, newArchived);
            setCourses(prev => prev.map(c => c.id === course.id ? { ...c, archived: newArchived } : c));
            addToast(`Offering "${course.title}" ${newArchived ? 'moved to archives' : 'restored to active listing'}.`);
        } catch (err) {
            addToast('Lifecycle update failed.', 'error');
        } finally {
            setIsArchiving(false);
        }
    };

    const handleDelete = async () => {
        try {
            setIsDeleting(true);
            await deleteCourse(deleteTarget.id);
            setCourses(prev => prev.filter(c => c.id !== deleteTarget.id));
            addToast(`Course node "${deleteTarget.title}" purged from index.`);
            setDeleteTarget(null);
        } catch (err) {
            addToast('Critical error during deletion protocol.', 'error');
            setDeleteTarget(null);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleEnrollStudent = async (courseId, studentId) => {
        try {
            setIsEnrolling(true);
            await enrollStudent(studentId, courseId);
            setCourses(prev => prev.map(c => {
                if (c.id === courseId) {
                    const newEnrolled = (c.enrolled ?? 0) + 1;
                    const newStatus = (c.capacity > 0 && newEnrolled >= c.capacity) ? 'FULL' : c.status;
                    return { ...c, enrolled: newEnrolled, status: newStatus };
                }
                return c;
            }));
            addToast('Student node mapped successfully.', 'success');
        } catch (err) {
            addToast('Enrollment mapping failed. Check for existing links.', 'error');
        } finally {
            setIsEnrolling(false);
        }
    };

    return (
        <Layout fullHeight>
            <Toast toasts={toasts} onDismiss={dismissToast} />

            {deleteTarget && (
                <ConfirmModal
                    course={deleteTarget}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteTarget(null)}
                    isDeleting={isDeleting}
                />
            )}

            <CourseDetailsSidebar
                course={activeDetailsCourse}
                isOpen={!!activeDetailsId}
                onClose={() => setActiveDetailsId(null)}
                students={students}
                onEnroll={handleEnrollStudent}
                isEnrolling={isEnrolling}
            />

            <div className="flex flex-1 flex-col overflow-hidden w-full h-full">

                {/* Header */}
                <div className="px-10 py-10 bg-white border-b border-slate-100 shrink-0">
                    <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-end gap-10">
                        <div className="flex items-center gap-6">
                            <div className="p-6 bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-[2.5rem] shadow-2xl shadow-indigo-600/30 border-4 border-white">
                                <Book size={32} />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-2">Academic Offerings</h1>
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs text-slate-400 font-bold leading-none">
                                        {isLoading ? 'Verifying records…' : `Managing ${courses.length} Indexed Courses`}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{isAdmin ? 'Administrative Terminal' : 'Student Access'}</p>
                                        {isAdmin && <Shield size={12} className="text-amber-500 animate-pulse" />}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
                                <button onClick={() => updateParams({ view: 'grid' })} className={`p-2.5 rounded-xl transition-all ${viewType === 'grid' ? 'bg-white shadow-xl text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}><LayoutGrid size={18} /></button>
                                <button onClick={() => updateParams({ view: 'list' })} className={`p-2.5 rounded-xl transition-all ${viewType === 'list' ? 'bg-white shadow-xl text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}><List size={18} /></button>
                            </div>
                            {isAdmin && (
                                <button onClick={() => { setShowAdd(v => !v); setEditTarget(null); }} className="px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all active:scale-95 shadow-2xl shadow-slate-900/20 flex items-center gap-3">
                                    <Plus size={16} /> New Offering
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="max-w-[1400px] mx-auto mt-12 flex flex-wrap items-center justify-between gap-6">
                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                            {DEPARTMENTS.map(dept => (
                                <button key={dept} onClick={() => updateParams({ dept, page: '1' })} className={`h-10 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeDept === dept ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}>{dept}</button>
                            ))}
                        </div>
                        <div className="h-4 w-px bg-slate-200 hidden md:block" />
                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                            {STATUSES.map(st => (
                                <button key={st} onClick={() => updateParams({ status: st, page: '1' })} className={`h-10 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeStatus === st ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/20' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}>{st}</button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Slide-in View Section */}
                {(showAdd || editTarget) && (
                    <div className="bg-slate-50 border-b border-slate-200 py-10 animate-in slide-in-from-top duration-500">
                        <CourseFormPanel
                            title={showAdd ? "Launch New Offering" : `Modify Offering`}
                            initial={editTarget || EMPTY_FORM}
                            onSave={showAdd ? handleCreate : handleUpdate}
                            onCancel={() => { setShowAdd(false); setEditTarget(null); }}
                            isSubmitting={isCreating || isUpdating}
                        />
                    </div>
                )}

                {/* Main Content Area */}
                <div className="flex-1 overflow-auto custom-scrollbar bg-slate-50/50 p-10">
                    <div className="max-w-[1400px] mx-auto">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-40 gap-6">
                                <div className="relative">
                                    <Loader2 size={64} className="animate-spin text-indigo-600 opacity-20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="size-4 bg-indigo-600 rounded-full animate-bounce" />
                                    </div>
                                </div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Syncing Catalog Node…</p>
                            </div>
                        ) : fetchError ? (
                            <div className="max-w-2xl mx-auto p-12 bg-white rounded-[3rem] border border-rose-100 text-center shadow-2xl shadow-rose-500/5">
                                <div className="p-5 bg-rose-50 rounded-[2rem] text-rose-500 mb-6 inline-block shadow-lg border-2 border-white"><XCircle size={40} /></div>
                                <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Sync Exception</h2>
                                <p className="text-sm text-slate-500 mb-10 leading-relaxed font-medium">{fetchError}</p>
                                <button onClick={fetchData} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-xl">Handshake Retry</button>
                            </div>
                        ) : courses.length === 0 ? (
                            <div className="text-center py-40 bg-white rounded-[3.5rem] border-4 border-dashed border-slate-100 shadow-inner">
                                <div className="p-8 bg-slate-50 rounded-[2.5rem] mb-6 inline-block text-slate-200"><BookOpen size={80} /></div>
                                <h3 className="text-3xl font-black text-slate-800 tracking-tighter">Null Result Set</h3>
                                <p className="text-slate-400 mt-3 font-medium text-lg">Adjust your filters to locate offerings.</p>
                            </div>
                        ) : viewType === 'grid' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {paginatedCourses.map(course => {
                                    const fillPct = course.capacity > 0 ? Math.round(((course.enrolled ?? 0) / course.capacity) * 100) : 0;
                                    return (
                                        <div
                                            key={course.id}
                                            onClick={() => setActiveDetailsId(course.id)}
                                            className="bg-white rounded-[3rem] border border-slate-200/60 shadow-sm overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group cursor-pointer relative"
                                        >
                                            <div className="absolute top-6 right-6 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {isAdmin && (
                                                    <>
                                                        <button onClick={(e) => { e.stopPropagation(); setEditTarget(course); setShowAdd(false); }} className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-indigo-600 shadow-xl border border-white transition-all"><Pencil size={16} /></button>
                                                        <button onClick={(e) => { e.stopPropagation(); handleArchiveToggle(course); }} className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-amber-600 shadow-xl border border-white transition-all">
                                                            {course.archived ? <RefreshCcw size={16} /> : <Archive size={16} />}
                                                        </button>
                                                        <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(course); }} className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-rose-600 shadow-xl border border-white transition-all"><Trash2 size={16} /></button>
                                                    </>
                                                )}
                                            </div>

                                            <div className={`h-40 bg-gradient-to-br ${course.bannerGradient || 'from-indigo-600 to-blue-700'} p-8 relative overflow-hidden transition-all duration-700 group-hover:h-48 flex flex-col justify-end`}>
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
                                                <div className="relative z-10">
                                                    <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white border border-white/10 shadow-lg">
                                                        {course.courseCode || 'STD-404'}
                                                    </span>
                                                    <div className="mt-4 flex items-center gap-2">
                                                        <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border-2 border-white shadow-xl ${STATUS_STYLES[course.status] || STATUS_STYLES.ARCHIVED}`}>
                                                            {course.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-10 flex flex-col flex-1">
                                                <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2 min-h-[3.5rem] tracking-tight">{course.title}</h3>
                                                <p className="text-sm text-slate-400 font-bold mt-2 italic">by {course.instructorName}</p>

                                                <div className="flex flex-wrap gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-8 mb-10 overflow-hidden">
                                                    <span className="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"><BookOpen size={14} className="text-indigo-600" />{course.department}</span>
                                                    <span className="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"><Award size={14} className="text-amber-500" />{course.credits} Credits</span>
                                                </div>

                                                {course.capacity > 0 && (
                                                    <div className="mt-auto space-y-4">
                                                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest leading-none">
                                                            <div className="flex items-center gap-2 text-slate-900">
                                                                <Users size={14} className="text-indigo-600" />
                                                                {course.enrolled ?? 0} / {course.capacity} STAFFED
                                                            </div>
                                                            <span className={`px-2 py-0.5 rounded ${fillPct >= 90 ? 'bg-rose-50 text-rose-600' : 'text-slate-300'}`}>{fillPct}% LOAD</span>
                                                        </div>
                                                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100 shadow-inner p-0.5">
                                                            <div className={`h-full rounded-full transition-all duration-1000 shadow-sm ${fillPct >= 100 ? 'bg-rose-500' : fillPct >= 80 ? 'bg-amber-400' : 'bg-indigo-600'}`} style={{ width: `${Math.min(fillPct, 100)}%` }} />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="bg-white rounded-[3rem] border border-slate-200/60 overflow-hidden shadow-2xl">
                                <table className="w-full text-left border-collapse min-w-[1000px]">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-100">
                                            <th className="py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Offering Spec</th>
                                            <th className="py-6 px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Department</th>
                                            <th className="py-6 px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Logistics</th>
                                            <th className="py-6 px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Metrics</th>
                                            <th className="py-6 px-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Ops</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {paginatedCourses.map(course => {
                                            const fillPct = course.capacity > 0 ? Math.round(((course.enrolled ?? 0) / course.capacity) * 100) : 0;
                                            return (
                                                <tr key={course.id} onClick={() => setActiveDetailsId(course.id)} className="group hover:bg-slate-50/80 transition-all cursor-pointer">
                                                    <td className="py-8 px-10 max-w-sm">
                                                        <div className="flex items-center gap-6">
                                                            <div className={`w-3 h-14 rounded-full bg-gradient-to-b ${course.bannerGradient || 'from-indigo-600 to-blue-700'} opacity-20 group-hover:opacity-100 transition-opacity`} />
                                                            <div>
                                                                <p className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight leading-tight mb-1">{course.title}</p>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">NODE: {course.courseCode || 'N/A'}</span>
                                                                    <span className="text-slate-200">•</span>
                                                                    <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest italic">{course.instructorName}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-8 px-6">
                                                        <span className="px-4 py-2 rounded-2xl bg-slate-100 text-slate-900 text-[10px] font-black border border-slate-200 uppercase tracking-widest">{course.department}</span>
                                                    </td>
                                                    <td className="py-8 px-6">
                                                        <div className="flex flex-col gap-2">
                                                            <span className="text-[10px] text-slate-900 font-black flex items-center gap-2 tracking-widest uppercase"><Clock size={12} className="text-indigo-600" /> {course.schedule || 'TBA'}</span>
                                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest ml-5">@{course.location || 'GLOBAL'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-8 px-6">
                                                        <div className="flex flex-col gap-3 min-w-[140px]">
                                                            <div className="flex justify-between text-[10px] font-black uppercase text-slate-900 tracking-widest leading-none">
                                                                <span>{course.enrolled ?? 0} LOADED</span>
                                                                <span className={fillPct >= 90 ? 'text-rose-600' : ''}>{fillPct}%</span>
                                                            </div>
                                                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-100 shadow-inner p-0.5">
                                                                <div className={`h-full rounded-full transition-all duration-700 ${fillPct >= 100 ? 'bg-rose-500' : 'bg-indigo-600'}`} style={{ width: `${Math.min(fillPct, 100)}%` }} />
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-8 px-10 text-right">
                                                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                                            {isAdmin && (
                                                                <>
                                                                    <button onClick={(e) => { e.stopPropagation(); setEditTarget(course); setShowAdd(false); }} className="p-3 bg-white rounded-2xl text-slate-400 hover:text-indigo-600 shadow-xl border border-slate-100 transition-all"><Pencil size={16} /></button>
                                                                    <button onClick={(e) => { e.stopPropagation(); handleArchiveToggle(course); }} className="p-3 bg-white rounded-2xl text-slate-400 hover:text-amber-600 shadow-xl border border-slate-100 transition-all">
                                                                        {course.archived ? <RefreshCcw size={16} /> : <Archive size={16} />}
                                                                    </button>
                                                                    <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(course); }} className="p-3 bg-white rounded-2xl text-slate-400 hover:text-rose-600 shadow-xl border border-slate-100 transition-all"><Trash2 size={16} /></button>
                                                                </>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pagination Controls */}
                {!isLoading && !fetchError && filteredCourses.length > 0 && (
                    <div className="px-8 py-5 bg-white border-t border-slate-200 flex items-center justify-between shrink-0">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Catalog View: <span className="text-slate-900 ml-1">{(currentPage - 1) * ITEMS_PER_PAGE + 1} – {Math.min(currentPage * ITEMS_PER_PAGE, filteredCourses.length)}</span> of {filteredCourses.length} Results
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => updateParams({ page: String(currentPage - 1) })}
                                disabled={currentPage <= 1}
                                className="px-8 py-3 bg-white border border-slate-200 rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 disabled:opacity-30 transition-all active:scale-95 shadow-sm"
                            >
                                Back
                            </button>
                            <button
                                onClick={() => updateParams({ page: String(currentPage + 1) })}
                                disabled={courses.length <= currentPage * ITEMS_PER_PAGE}
                                className="px-8 py-3 bg-slate-900 text-white rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-2xl shadow-slate-900/20 disabled:opacity-30"
                            >
                                Advance
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </Layout >
    );
}
