import { useState, useEffect, useMemo } from 'react';
import {
    Search, Filter, BookOpen, Clock,
    MapPin, GraduationCap, Calendar,
    ShoppingCart, Send, CheckCircle2,
    X, AlertCircle, Sparkles, Loader2,
    Database, Users, Globe
} from 'lucide-react';
import { useAuth } from '../context/AuthProvider';
import Layout from '../components/Layout';
import { getAllCourses } from '../api/courseService';
import { getStudentEnrollments, enrollStudent } from '../api/enrollmentService';

// ─── MINI CALENDAR COMPONENT ───────────────────────────────────────────────────
function MiniCalendar({ selected }) {
    const days = ['M', 'T', 'W', 'T', 'F'];
    const dayMap = { 'Mon': 'M', 'Tue': 'T', 'Wed': 'W', 'Thu': 'T', 'Fri': 'F' };

    const getSlotsForDay = (dayChar) => {
        return selected.filter(c => {
            const schedule = c.schedule || '';
            return schedule.includes(dayChar) ||
                Object.entries(dayMap).some(([key, val]) => val === dayChar && schedule.includes(key));
        });
    };

    return (
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-blue-600/5">
            <h4 className="text-[10px] font-black mb-10 flex items-center gap-3 text-slate-400 uppercase tracking-[0.3em]">
                <Calendar size={14} className="text-blue-600" />
                Temporal Mapping
            </h4>
            <div className="grid grid-cols-5 gap-2 h-40">
                {days.map((day, idx) => {
                    const lessons = getSlotsForDay(day);
                    return (
                        <div key={idx} className="bg-slate-50/50 rounded-2xl relative overflow-hidden border border-slate-100/50">
                            {lessons.map((c, i) => (
                                <div
                                    key={c.id}
                                    className={`absolute inset-x-1 h-8 bg-blue-600/10 rounded-xl border-l-[3px] border-blue-600 transition-all hover:scale-110 hover:bg-blue-600 hover:border-white group cursor-help z-10`}
                                    style={{ top: `${(i + 1) * 28}px` }}
                                    title={`${c.courseCode}: ${c.title}`}
                                >
                                    <div className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded shadow-xl whitespace-nowrap z-50">
                                        {c.courseCode}
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
            <div className="flex justify-between mt-4 px-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                {days.map((d, i) => <span key={i}>{d}</span>)}
            </div>
        </div>
    );
}

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function StudentEnrollment() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('browse');
    const [searchQuery, setSearchQuery] = useState('');
    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [selectedCourses, setSelectedCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [enrollmentError, setEnrollmentError] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
    };

    const dismissToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                setFetchError(null);
                const [cData, eData] = await Promise.all([
                    getAllCourses(),
                    getStudentEnrollments(user.userId)
                ]);
                setCourses(cData);
                setEnrollments(eData);
            } catch (err) {
                console.error("Error fetching data:", err);
                setFetchError(err.friendlyMessage || "Unable to load academic catalog.");
            } finally {
                setIsLoading(false);
            }
        };
        if (user?.userId) fetchData();
    }, [user?.userId]);

    const enrolledCourseIds = useMemo(() =>
        new Set(enrollments.map(e => e.course.id)),
        [enrollments]);

    const filteredCourses = useMemo(() => {
        return courses.filter(c => {
            const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.courseCode?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDept = deptFilter === 'All' || c.department === deptFilter;
            return matchesSearch && matchesDept;
        });
    }, [courses, searchQuery, deptFilter]);

    const departments = useMemo(() =>
        ['All', ...new Set(courses.map(c => c.department))],
        [courses]);

    const totalCredits = selectedCourses.reduce((acc, c) => acc + (c.credits || 0), 0);
    const maxCredits = 18.0;
    const progressPercent = Math.min((totalCredits / maxCredits) * 100, 100);

    const toggleCourse = (course) => {
        if (selectedCourses.find(c => c.id === course.id)) {
            setSelectedCourses(selectedCourses.filter(c => c.id !== course.id));
        } else {
            setSelectedCourses([...selectedCourses, course]);
        }
    };

    const handleCompleteEnrollment = async () => {
        if (selectedCourses.length === 0) return;

        try {
            setIsSubmitting(true);
            setEnrollmentError(null);
            setIsSuccess(false);

            for (const course of selectedCourses) {
                await enrollStudent(user.userId, course.id);
            }

            const updatedEnrollments = await getStudentEnrollments(user.userId);
            setEnrollments(updatedEnrollments);
            setSelectedCourses([]);
            setIsSuccess(true);
            addToast("Module synchronization complete. Academic record updated.");

            // Reset success state after a delay
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (err) {
            console.error("Enrollment error:", err);
            const msg = err.friendlyMessage || "Sync failed. Network handshake timeout.";
            setEnrollmentError(msg);
            addToast(msg, "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center h-full py-40 animate-pulse gap-6">
                    <div className="relative">
                        <Loader2 size={48} className="animate-spin text-blue-600 opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="size-3 bg-blue-600 rounded-full animate-bounce" />
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Accessing Academic Matrix…</p>
                </div>
            </Layout>
        );
    }

    if (fetchError) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-20 p-12 bg-white rounded-[3rem] border border-rose-100 text-center shadow-2xl shadow-rose-500/5">
                    <div className="p-5 bg-rose-50 rounded-[2rem] text-rose-500 mb-6 inline-block shadow-lg border-2 border-white"><AlertCircle size={40} /></div>
                    <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Access Restricted</h2>
                    <p className="text-sm text-slate-500 mb-10 leading-relaxed font-bold italic">"{fetchError}"</p>
                    <button onClick={() => window.location.reload()} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">Retry Authorization</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            {/* Toast System */}
            <div className="fixed bottom-10 right-10 z-[100] flex flex-col gap-4 pointer-events-none">
                {toasts.map(t => (
                    <div key={t.id} className={`pointer-events-auto flex items-center gap-5 px-8 py-5 rounded-[2rem] shadow-2xl border text-xs font-black uppercase tracking-widest min-w-[320px] max-w-md animate-in slide-in-from-right-10 duration-500 ${t.type === 'success' ? 'bg-emerald-900 border-emerald-800 text-emerald-100' : 'bg-rose-900 border-rose-800 text-rose-100'}`}>
                        <div className={`p-2 rounded-xl ${t.type === 'success' ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
                            {t.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                        </div>
                        <span className="flex-1">{t.message}</span>
                        <button onClick={() => dismissToast(t.id)} className="opacity-40 hover:opacity-100 transition-opacity"><X size={16} /></button>
                    </div>
                ))}
            </div>

            <div className="max-w-[1400px] mx-auto w-full flex flex-col gap-14 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                {/* Header Section */}
                <div className="bg-white/50 backdrop-blur-sm p-12 rounded-[4rem] border border-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-10">
                    <div className="flex items-center gap-8">
                        <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-white">
                            <Database size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-4">Course Registry</h1>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 shadow-sm">
                                    <Sparkles size={12} className="text-blue-600 animate-pulse" />
                                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none">Open Enrollment</span>
                                </div>
                                <span className="text-slate-200">•</span>
                                <p className="text-xs text-slate-400 font-bold leading-none uppercase tracking-widest">Fall Term 2024</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm">
                        <button
                            onClick={() => setActiveTab('browse')}
                            className={`px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === 'browse' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            Global Catalog
                        </button>
                        <button
                            onClick={() => setActiveTab('schedule')}
                            className={`px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === 'schedule' ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            My Timetable
                        </button>
                    </div>
                </div>

                {/* Registry Logic Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20">
                    {/* Left Column: Courses Directory */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* Search and Filters */}
                        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50 flex flex-col gap-8">
                            <div className="flex-1 relative group">
                                <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="text"
                                    className="w-full h-18 pl-18 pr-6 bg-slate-50 border-none rounded-[2rem] text-sm font-black text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none"
                                    placeholder="Query by Course Title, Module Code, or Professor Identification…"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="flex flex-wrap gap-4 items-center">
                                <div className="flex-1 min-w-[200px] relative group">
                                    <select
                                        value={deptFilter}
                                        onChange={(e) => setDeptFilter(e.target.value)}
                                        className="w-full h-16 pl-8 pr-12 bg-slate-50 border-none rounded-2xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-blue-600/5 appearance-none cursor-pointer"
                                    >
                                        {departments.map(dept => (
                                            <option key={dept} value={dept}>{dept} Sector</option>
                                        ))}
                                    </select>
                                    <Filter size={16} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none group-hover:text-blue-600" />
                                </div>
                                <div className="flex items-center gap-3 px-6 h-16 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                                    <Globe size={16} className="text-blue-600" />
                                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{filteredCourses.length} Units Found</span>
                                </div>
                            </div>
                        </div>

                        {/* Courses Feed */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {filteredCourses.map((course) => {
                                const isEnrolled = enrolledCourseIds.has(course.id);
                                const isSelected = selectedCourses.some(c => c.id === course.id);
                                const fillPct = Math.round(((course.enrolled || 0) / (course.capacity || 100)) * 100);

                                return (
                                    <div
                                        key={course.id}
                                        className={`bg-white border rounded-[3.5rem] p-10 shadow-sm group transition-all duration-700 hover:shadow-[0_32px_64px_-16px_rgba(37,99,235,0.1)] hover:-translate-y-2 relative overflow-hidden ${isEnrolled ? 'border-emerald-100 bg-emerald-50/10 grayscale-[0.5]' :
                                            isSelected ? 'border-blue-600 ring-4 ring-blue-600/5' : 'border-slate-50'
                                            }`}
                                    >
                                        {isEnrolled && (
                                            <div className="absolute top-0 right-0 p-8 text-emerald-500">
                                                <CheckCircle2 size={32} />
                                            </div>
                                        )}

                                        <div className="mb-10">
                                            <div className="flex items-center gap-3 mb-6">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${isEnrolled ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    'bg-blue-50 text-blue-600 border-blue-100'
                                                    }`}>
                                                    {course.courseCode}
                                                </span>
                                            </div>
                                            <h4 className="font-black text-2xl text-slate-900 leading-[1.1] group-hover:text-blue-600 transition-colors tracking-tighter">
                                                {course.title}
                                            </h4>
                                        </div>

                                        <div className="space-y-5 mb-12">
                                            <div className="flex items-center gap-4 text-slate-400">
                                                <div className="size-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors"><Users size={16} /></div>
                                                <span className="text-xs font-bold text-slate-600 tracking-tight">{course.instructorName}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-slate-400">
                                                <div className="size-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors"><Clock size={16} /></div>
                                                <span className="text-xs font-bold text-slate-600 tracking-tight">{course.schedule}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-slate-400">
                                                <div className="size-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors"><MapPin size={16} /></div>
                                                <span className="text-xs font-bold text-slate-600 tracking-tight">{course.location?.split(',')[0]} ( {course.credits?.toFixed(1)} Credits )</span>
                                            </div>
                                        </div>

                                        <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                                            <div className="space-y-2">
                                                <p className="text-[10px] font-black uppercase text-slate-300 tracking-widest">{course.enrolled} / {course.capacity} Nodes Full</p>
                                                <div className="w-24 h-1.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-[2px]">
                                                    <div className={`h-full rounded-full transition-all duration-1000 ${fillPct >= 90 ? 'bg-rose-500' : 'bg-blue-600'}`} style={{ width: `${fillPct}%` }} />
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => !isEnrolled && toggleCourse(course)}
                                                disabled={isEnrolled || (fillPct >= 100 && !isSelected)}
                                                className={`px-8 h-12 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 active:scale-95 ${isEnrolled ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20' :
                                                    isSelected ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/30 ring-4 ring-blue-600/10' :
                                                        'bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/10'
                                                    } disabled:opacity-20 disabled:grayscale disabled:scale-100`}
                                            >
                                                {isEnrolled ? <CheckCircle2 size={16} /> : isSelected ? <X size={16} /> : <BookOpen size={16} />}
                                                {isEnrolled ? 'Success' : isSelected ? 'Remove' : 'Select'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Column: Reservation Sidebar */}
                    <div className="lg:col-span-4 space-y-10 sticky top-[6.5rem]">
                        {/* Cart Hub */}
                        <div className="bg-slate-900 rounded-[3.5rem] shadow-[0_64px_128px_-32px_rgba(15,23,42,0.5)] overflow-hidden text-white flex flex-col relative ring-1 ring-white/10 group">
                            <div className="absolute -top-24 -right-24 size-64 bg-blue-600/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000" />

                            <div className="p-10 border-b border-white/5 relative z-10">
                                <div className="flex items-center justify-between mb-10">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Sync Queue</h3>
                                    <div className="px-4 py-1.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                        <div className="size-1.5 bg-blue-500 rounded-full animate-ping" />
                                        {selectedCourses.length} Mapping(s)
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="space-y-1">
                                        <p className="text-6xl font-black tracking-tight tabular-nums leading-none">{totalCredits.toFixed(1)}</p>
                                        <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Total Credit Units</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Cap: {maxCredits.toFixed(1)}</p>
                                        <div className="h-2 w-24 bg-white/5 border border-white/5 rounded-full overflow-hidden p-0.5">
                                            <div className={`h-full rounded-full transition-all duration-1000 ${totalCredits > maxCredits ? 'bg-rose-500' : 'bg-blue-600'}`} style={{ width: `${progressPercent}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 space-y-4 max-h-[400px] overflow-y-auto custom-scrollbar relative z-10">
                                {selectedCourses.length === 0 ? (
                                    <div className="py-20 text-center flex flex-col items-center gap-6 opacity-20 group/empty">
                                        <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 group-hover/empty:scale-110 transition-transform duration-500"><ShoppingCart size={48} /></div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Queue Terminal Idle</p>
                                    </div>
                                ) : (
                                    selectedCourses.map(c => (
                                        <div key={c.id} className="group/item flex gap-5 p-6 rounded-[2.5rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-500 relative overflow-hidden">
                                            <div className="size-14 rounded-2xl bg-blue-600/10 flex items-center justify-center shrink-0 text-blue-500 font-black text-xs border border-white/5 group-hover/item:bg-blue-600 group-hover/item:text-white transition-all">
                                                {c.courseCode}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h5 className="text-sm font-black truncate mb-1 group-hover/item:text-blue-400 transition-colors">{c.title}</h5>
                                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest italic">{c.credits?.toFixed(1)} Credits • Session 01</p>
                                            </div>
                                            <button
                                                onClick={() => toggleCourse(c)}
                                                className="opacity-0 group-hover/item:opacity-100 size-10 flex items-center justify-center rounded-2xl hover:bg-rose-500/10 hover:text-rose-500 transition-all text-white/20"
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="p-10 bg-black/40 border-t border-white/5 relative z-10 mt-auto">
                                {enrollmentError && (
                                    <div className="mb-6 p-5 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-200 text-[10px] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                                        <AlertCircle size={14} className="shrink-0" />
                                        <span>{enrollmentError}</span>
                                    </div>
                                )}

                                {isSuccess && (
                                    <div className="mb-6 p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-200 text-[10px] font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                                        <CheckCircle2 size={14} className="shrink-0" />
                                        <span>Academic synchronization complete. Records updated.</span>
                                    </div>
                                )}

                                <button
                                    onClick={handleCompleteEnrollment}
                                    disabled={selectedCourses.length === 0 || totalCredits > maxCredits || isSubmitting}
                                    className={`w-full h-20 font-black rounded-[2.5rem] shadow-2xl transition-all flex items-center justify-center gap-4 disabled:opacity-20 disabled:grayscale disabled:scale-100 uppercase tracking-[0.3em] text-[10px] ${isSuccess ? 'bg-emerald-600 text-white shadow-emerald-600/20' : 'bg-blue-600 text-white shadow-blue-600/20 hover:scale-[1.02] active:scale-[0.98] hover:bg-blue-500'
                                        }`}
                                >
                                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : isSuccess ? <CheckCircle2 size={18} /> : <Send size={18} />}
                                    {isSubmitting ? 'Syncing Units' : isSuccess ? 'Success' : 'Solidify Enrollment'}
                                </button>
                                <p className="text-[9px] text-center text-white/20 mt-8 uppercase font-black tracking-[0.4em] animate-pulse">
                                    Registration window closing: 48h 22m
                                </p>
                            </div>
                        </div>

                        {/* Calendar Node */}
                        <MiniCalendar selected={[...enrollments.map(e => e.course), ...selectedCourses]} />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
