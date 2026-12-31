import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
    School, Award, Clock, ArrowRight,
    BookOpen, Sparkles, Library, Wallet,
    Calendar, Briefcase, TrendingUp, Users,
    Loader2, AlertCircle, CheckCircle2,
    GraduationCap, ClipboardList, Target
} from 'lucide-react';
import Layout from '../components/Layout';
import { getStudentEnrollments } from '../api/enrollmentService';
import { getStudentById } from '../api/studentService';
import { useAuth } from '../context/AuthProvider';

export default function StudentDashboard() {
    const { user } = useAuth();
    const studentId = parseInt(user?.userId, 10) || 1;

    const [student, setStudent] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [studentData, enrollmentData] = await Promise.all([
                    getStudentById(studentId),
                    getStudentEnrollments(studentId)
                ]);
                setStudent(studentData);
                setEnrollments(enrollmentData);
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setError("Failed to synchronize with university servers.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [studentId]);

    if (loading) {
        return (
            <Layout fullHeight>
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <Loader2 size={36} className="animate-spin text-[#2979FF] opacity-60" />
                    <p className="text-sm font-medium text-slate-400">Loading your dashboard…</p>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-20 p-10 bg-white rounded-lg border border-rose-100 text-center shadow-xl">
                    <div className="p-4 bg-rose-50 rounded-[4px] text-rose-500 mb-4 inline-block"><AlertCircle size={32} /></div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-2">Connection Failed</h2>
                    <p className="text-sm text-slate-500 mb-8">{error}</p>
                    <button onClick={() => window.location.reload()} className="px-8 py-3 bg-[#1A237E] text-white rounded-[4px] text-sm font-semibold hover:bg-[#121858] transition-all">Retry</button>
                </div>
            </Layout>
        );
    }

    const totalCredits = enrollments.reduce((acc, curr) => acc + (curr.course.credits || 0), 0);
    const gpaValue = student?.gpa || 0.0;

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto space-y-6 animate-in fade-in duration-700 pb-10">
                {/* Welcome Header */}
                <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-[4px] bg-[#1A237E] flex items-center justify-center text-white shadow-md">
                            <GraduationCap size={28} />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-slate-900">Welcome back, {student?.name?.split(' ')[0] || 'Scholar'}!</h1>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-medium text-[#2979FF]">{student?.department || 'Information Systems'}</span>
                                <span className="text-slate-300">•</span>
                                <span className="text-xs text-slate-400">Student #{student?.id}</span>
                            </div>
                        </div>
                    </div>
                    <NavLink to="/enrollment" className="px-5 h-10 bg-[#2979FF] text-white rounded-[4px] text-sm font-medium hover:bg-[#1565C0] transition-all shadow-sm flex items-center gap-2">
                        <ClipboardList size={15} /> Course Registration
                    </NavLink>
                </div>

                {/* Main Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Stats Row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { label: 'Current GPA', value: gpaValue, unit: 'GPA', icon: <School size={18} />, color: 'blue', trend: '+0.2' },
                                { label: 'Credits Earned', value: totalCredits, unit: 'CR', icon: <Award size={18} />, color: 'indigo', sub: 'Target: 120' },
                                { label: 'Active Courses', value: enrollments.length, unit: 'Courses', icon: <BookOpen size={18} />, color: 'emerald' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-2.5 rounded-lg bg-${stat.color}-50 text-${stat.color}-600`}>
                                            {stat.icon}
                                        </div>
                                        {stat.trend && (
                                            <div className="flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-[4px] border border-emerald-100">
                                                <TrendingUp size={10} className="text-emerald-500" />
                                                <span className="text-[10px] font-semibold text-emerald-600">{stat.trend}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-baseline gap-1.5">
                                        <h4 className="text-2xl font-bold text-slate-900">{stat.value}</h4>
                                        <span className="text-xs font-medium text-slate-400 uppercase">{stat.unit}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                                    {stat.sub && (
                                        <div className="mt-3 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 w-1/3 rounded-full" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Weekly Timetable - compact table */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-[#1A237E] rounded-[4px] text-white">
                                        <Calendar size={15} />
                                    </div>
                                    <h3 className="text-base font-semibold text-slate-900">Weekly Timetable</h3>
                                </div>
                                <NavLink to="/student/schedule" className="text-xs font-medium text-[#2979FF] hover:underline">Full Schedule</NavLink>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[500px]">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-200">
                                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(d => (
                                                <th key={d} className="py-2 px-4 text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-center">{d}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                                                <td key={day} className="py-3 px-3 border-t border-gray-100 align-top">
                                                    {(day === 'Mon' || day === 'Wed') ? (
                                                        <div className="p-2 bg-blue-50 border-l-2 border-[#2979FF] rounded-[4px]">
                                                            <p className="text-[11px] font-semibold text-[#1A237E] truncate">Intro to AI</p>
                                                            <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5"><Clock size={9} /> 09:00</p>
                                                        </div>
                                                    ) : (day === 'Tue' || day === 'Thu') ? (
                                                        <div className="p-2 bg-indigo-50 border-l-2 border-indigo-500 rounded-[4px]">
                                                            <p className="text-[11px] font-semibold text-indigo-800 truncate">Data Structs</p>
                                                            <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5"><Clock size={9} /> 11:30</p>
                                                        </div>
                                                    ) : (
                                                        <div className="h-14 border border-dashed border-slate-100 rounded-[4px]" />
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Enrolled Courses — High-density table */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="text-base font-semibold text-slate-900">Enrolled Courses</h3>
                                <NavLink to="/courses" className="text-xs font-medium text-[#2979FF] hover:underline">Browse All</NavLink>
                            </div>
                            {enrollments.length === 0 ? (
                                <div className="py-16 text-center">
                                    <BookOpen size={36} className="mx-auto mb-3 text-slate-200" />
                                    <p className="text-sm font-medium text-slate-400">No courses enrolled yet</p>
                                    <NavLink to="/enrollment" className="mt-4 inline-block px-5 h-9 bg-[#2979FF] text-white rounded-[4px] text-sm font-medium hover:bg-[#1565C0] transition-all">Register Now</NavLink>
                                </div>
                            ) : (
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-200">
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Course</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Instructor</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-right">Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {enrollments.map((enr) => (
                                            <tr key={enr.id} className="border-t border-gray-100 hover:bg-slate-50 transition-colors">
                                                <td className="py-3 px-5">
                                                    <div className="flex items-center gap-3">
                                                        <span className="px-2 py-1 bg-[#1A237E]/10 text-[#1A237E] rounded-[4px] text-[11px] font-semibold">{enr.course.courseCode}</span>
                                                        <span className="text-sm font-medium text-slate-900 line-clamp-1">{enr.course.title}</span>
                                                    </div>
                                                </td>
                                                <td className="py-3 px-5 text-sm text-slate-500">
                                                    {enr.course.instructorName || 'TBA'}
                                                </td>
                                                <td className="py-3 px-5 text-right">
                                                    <span className={`px-2 py-1 rounded-[4px] text-[11px] font-semibold ${enr.grade === 'N/A' || enr.grade === 'PENDING' ? 'bg-amber-50 border border-amber-200 text-amber-700' : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                                                        }`}>{enr.grade || 'PENDING'}</span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Deadlines */}
                        <div className="bg-[#1A237E] rounded-lg text-white overflow-hidden">
                            <div className="px-5 py-4 border-b border-white/10">
                                <p className="text-[10px] font-medium text-[#2979FF] uppercase tracking-wider mb-0.5">High Priority</p>
                                <h3 className="text-base font-semibold">Critical Deadlines</h3>
                            </div>
                            <div className="p-4 space-y-2">
                                {[
                                    { title: 'Project Phase 01', course: 'Machine Learning', due: 'In 6 hours', color: 'rose' },
                                    { title: 'Algorithm Lab', course: 'Data Structures', due: 'Tomorrow', color: 'blue' },
                                    { title: 'UX Research', course: 'Interaction Design', due: 'Oct 24th', color: 'amber' },
                                ].map((task, i) => (
                                    <div key={i} className="p-3 rounded-[4px] bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-between group/task">
                                        <div>
                                            <p className="text-sm font-medium text-white">{task.title}</p>
                                            <p className="text-[11px] text-white/50 mt-0.5">{task.course}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-medium text-white/60">{task.due}</span>
                                            <ArrowRight size={13} className="ml-1 inline text-white/30 group-hover/task:translate-x-0.5 transition-transform" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="px-4 pb-4">
                                <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-[4px] text-xs font-medium transition-all">View All Tasks</button>
                            </div>
                        </div>

                        {/* Quick Resources Grid */}
                        <div className="bg-white rounded-lg p-5 border border-slate-200 shadow-sm">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Academic Resources</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: 'E-Library', icon: <Library size={18} /> },
                                    { label: 'Study Vault', icon: <Wallet size={18} /> },
                                    { label: 'Career Portal', icon: <Briefcase size={18} /> },
                                    { label: 'University Mail', icon: <School size={18} /> },
                                ].map((item, idx) => (
                                    <button key={idx} className="flex flex-col items-center justify-center p-4 rounded-[4px] bg-slate-50 hover:bg-[#1A237E] hover:text-white group transition-all duration-300 border border-slate-100">
                                        <div className="mb-2 text-[#1A237E] group-hover:text-white transition-colors">{item.icon}</div>
                                        <span className="text-xs font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Career Banner */}
                        <div className="bg-gradient-to-br from-[#1A237E] to-[#2979FF] rounded-lg p-6 text-white">
                            <h4 className="text-base font-semibold flex items-center gap-2">Career Accelerator <Target size={15} className="text-blue-300" /></h4>
                            <p className="text-xs text-blue-200 mb-4 mt-1">Global Internship Program 2026</p>
                            <p className="text-xs text-white/60 leading-relaxed mb-5">Explore industry-partnered opportunities to accelerate your career.</p>
                            <button className="w-full py-2.5 bg-white text-[#1A237E] text-sm font-semibold rounded-[4px] hover:bg-blue-50 transition-all shadow-sm">Apply Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
