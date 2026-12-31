import { useState, useEffect, useMemo } from 'react';
import {
    Calendar, Clock, MapPin, BookOpen,
    Loader2, AlertCircle, GraduationCap, Sun, Sunset
} from 'lucide-react';
import Layout from '../components/Layout';
import { getStudentEnrollments } from '../api/enrollmentService';
import { useAuth } from '../context/AuthProvider';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const COURSE_COLORS = [
    { bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-700', sub: 'text-blue-400', badge: 'bg-blue-600' },
    { bg: 'bg-indigo-50', border: 'border-indigo-500', text: 'text-indigo-700', sub: 'text-indigo-400', badge: 'bg-indigo-600' },
    { bg: 'bg-violet-50', border: 'border-violet-500', text: 'text-violet-700', sub: 'text-violet-400', badge: 'bg-violet-600' },
    { bg: 'bg-emerald-50', border: 'border-emerald-500', text: 'text-emerald-700', sub: 'text-emerald-400', badge: 'bg-emerald-600' },
    { bg: 'bg-amber-50', border: 'border-amber-500', text: 'text-amber-700', sub: 'text-amber-400', badge: 'bg-amber-600' },
    { bg: 'bg-rose-50', border: 'border-rose-500', text: 'text-rose-700', sub: 'text-rose-400', badge: 'bg-rose-600' },
];

/**
 * Maps DB days string like "MWF" or "TR" to array of full day names.
 */
function mapDays(daysStr = '') {
    const map = { 'M': 'Mon', 'T': 'Tue', 'W': 'Wed', 'R': 'Thu', 'F': 'Fri' };
    return daysStr.split('').map(d => map[d]).filter(Boolean);
}

export default function StudentSchedule() {
    const { user } = useAuth();
    const studentId = parseInt(user?.userId, 10) || 1;

    const [enrollments, setEnrollments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                setIsLoading(true);
                const data = await getStudentEnrollments(studentId);
                setEnrollments(data);
            } catch (err) {
                setFetchError(err.friendlyMessage || 'Failed to load schedule.');
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [studentId]);

    const colorMap = useMemo(() => {
        const map = {};
        enrollments.forEach((e, idx) => {
            map[e.course.id] = COURSE_COLORS[idx % COURSE_COLORS.length];
        });
        return map;
    }, [enrollments]);

    const scheduleByDay = useMemo(() => {
        const grid = {};
        DAYS.forEach(d => (grid[d] = []));
        enrollments.forEach(e => {
            const days = mapDays(e.course.daysOfWeek || '');
            days.forEach(day => {
                if (grid[day]) grid[day].push(e.course);
            });
        });
        // Sort each day by start time
        Object.keys(grid).forEach(day => {
            grid[day].sort((a, b) => (a.startTime || '00:00').localeCompare(b.startTime || '00:00'));
        });
        return grid;
    }, [enrollments]);

    const filteredDays = selectedDay ? { [selectedDay]: scheduleByDay[selectedDay] } : scheduleByDay;

    if (isLoading) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center h-full py-40 gap-6">
                    <div className="relative">
                        <Loader2 size={48} className="animate-spin text-blue-600 opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="size-3 bg-blue-600 rounded-full animate-bounce" />
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Building Dynamic Calendar…</p>
                </div>
            </Layout>
        );
    }

    if (fetchError) {
        return (
            <Layout>
                <div className="max-w-xl mx-auto mt-20 p-12 bg-white rounded-[3rem] text-center border border-rose-100 shadow-2xl">
                    <div className="p-5 bg-rose-50 rounded-[2rem] text-rose-500 mb-6 inline-block"><AlertCircle size={40} /></div>
                    <h2 className="text-2xl font-black mb-2">Schedule Unavailable</h2>
                    <p className="text-sm text-slate-500 mb-8 italic">"{fetchError}"</p>
                    <button onClick={() => window.location.reload()} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all">Retry</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto w-full space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Header */}
                <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                        <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-white">
                            <Calendar size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-3">Weekly Class Grid</h1>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{enrollments.length} Enrolled Courses • Semester Schedule</p>
                        </div>
                    </div>
                    <div className="flex gap-2 bg-slate-50 p-2 rounded-[2rem] border border-slate-100 flex-wrap">
                        <button
                            onClick={() => setSelectedDay(null)}
                            className={`px-6 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!selectedDay ? 'bg-slate-900 text-white shadow-xl translate-y-[-2px]' : 'text-slate-400 hover:text-slate-600'}`}
                        >Full Week</button>
                        {DAYS.map(d => (
                            <button
                                key={d}
                                onClick={() => setSelectedDay(d === selectedDay ? null : d)}
                                className={`px-6 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedDay === d ? 'bg-slate-900 text-white shadow-xl translate-y-[-2px]' : 'text-slate-400 hover:text-slate-600'}`}
                            >{d}</button>
                        ))}
                    </div>
                </div>

                {/* Timetable Grid */}
                <div className={`grid gap-8 ${selectedDay ? 'grid-cols-1 max-w-lg mx-auto' : 'grid-cols-1 md:grid-cols-3 lg:grid-cols-5'}`}>
                    {Object.entries(filteredDays).map(([day, courses]) => (
                        <div key={day} className="space-y-6">
                            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 group">
                                <div className="size-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-[10px] font-black uppercase shadow-lg shadow-slate-900/10 group-hover:scale-110 transition-transform">
                                    {day.slice(0, 2)}
                                </div>
                                <div>
                                    <span className="text-xs font-black text-slate-900 uppercase tracking-widest block">{day}</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{courses.length} Sessions</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {courses.length === 0 ? (
                                    <div className="h-40 border-2 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 text-slate-200 group hover:border-blue-100 transition-colors">
                                        <Sun size={24} className="group-hover:text-amber-400 transition-colors" />
                                        <span className="text-[9px] font-black uppercase tracking-widest">No Classes</span>
                                    </div>
                                ) : (
                                    courses.map(course => {
                                        const color = colorMap[course.id] || COURSE_COLORS[0];
                                        return (
                                            <div key={course.id} className={`p-6 ${color.bg} rounded-[2rem] border-l-[6px] ${color.border} shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group`}>
                                                <div className="absolute top-0 right-0 p-4 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                                                    <Clock size={40} />
                                                </div>

                                                <div className="relative z-10">
                                                    <div className="flex items-center justify-between mb-4">
                                                        <span className={`text-[9px] font-black ${color.text} bg-white rounded-lg px-2.5 py-1 border border-current/10 uppercase tracking-widest`}>
                                                            {course.courseCode}
                                                        </span>
                                                        <div className={`flex items-center gap-1.5 ${color.sub} text-[10px] font-black`}>
                                                            <Clock size={12} />
                                                            <span>{course.startTime} – {course.endTime}</span>
                                                        </div>
                                                    </div>

                                                    <p className={`text-sm font-black ${color.text} leading-none mb-2 group-hover:underline decoration-2`}>{course.title}</p>
                                                    <p className={`text-[10px] font-bold ${color.sub} mb-4`}>{course.instructorName}</p>

                                                    {course.location && (
                                                        <div className={`flex items-center gap-2 ${color.sub} text-[10px] font-black uppercase tracking-wide`}>
                                                            <MapPin size={12} />
                                                            <span className="truncate">{course.location}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {enrollments.length === 0 && (
                    <div className="text-center py-24 flex flex-col items-center gap-6">
                        <div className="p-12 bg-slate-50 rounded-[4rem] text-slate-200"><BookOpen size={64} /></div>
                        <p className="text-2xl font-black text-slate-400 tracking-tight">Your Schedule is Empty</p>
                        <p className="text-xs text-slate-300 font-bold uppercase tracking-widest">Enroll in courses from the catalog to build your weekly plan</p>
                        <button className="mt-4 px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">Browse Catalog</button>
                    </div>
                )}
            </div>
        </Layout>
    );
}
