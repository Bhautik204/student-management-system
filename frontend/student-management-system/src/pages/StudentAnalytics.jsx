import { useState, useEffect, useMemo } from 'react';
import {
    BarChart2, TrendingUp, Award, BookOpen,
    Loader2, AlertCircle, PieChart, Target, Star
} from 'lucide-react';
import Layout from '../components/Layout';
import { getStudentAnalytics } from '../api/studentService';
import { useAuth } from '../context/AuthProvider';

const GRADE_COLORS = {
    'A': '#22c55e', 'A-': '#4ade80',
    'B+': '#3b82f6', 'B': '#60a5fa', 'B-': '#93c5fd',
    'C+': '#f59e0b', 'C': '#fbbf24', 'C-': '#fcd34d',
    'D+': '#f97316', 'D': '#fb923c', 'F': '#ef4444',
    'PENDING': '#94a3b8', 'N/A': '#cbd5e1',
};

export default function StudentAnalytics() {
    const { user } = useAuth();
    const studentId = parseInt(user?.userId, 10) || 1;

    const [analytics, setAnalytics] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                setIsLoading(true);
                const data = await getStudentAnalytics(studentId);
                setAnalytics(data);
            } catch (err) {
                setFetchError(err.friendlyMessage || 'Failed to load analytics.');
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [studentId]);

    const gpa = Number(analytics?.studentInfo?.gpa) || 0;
    const totalCredits = Number(analytics?.studentInfo?.credits) || 0;
    const enrollments = analytics?.enrollmentTrends || [];
    const gradeDistribution = analytics?.gradeDistribution ? Object.entries(analytics.gradeDistribution).map(([grade, count]) => ({ grade, count })) : [];
    const deptBreakdown = analytics?.graduationByDept ? analytics.graduationByDept.map(item => ({ dept: item.dept, credits: item.value * 3, courses: item.value })) : [];
    const gradedEnrollments = analytics?.enrollmentTrends ? analytics.enrollmentTrends.filter(e => e.grade && e.grade !== 'N/A' && e.grade !== 'PENDING') : [];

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
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Computing Analytics…</p>
                </div>
            </Layout>
        );
    }

    if (fetchError) {
        return (
            <Layout>
                <div className="max-w-xl mx-auto mt-20 p-12 bg-white rounded-[3rem] text-center border border-rose-100 shadow-2xl">
                    <div className="p-5 bg-rose-50 rounded-[2rem] text-rose-500 mb-6 inline-block"><AlertCircle size={40} /></div>
                    <h2 className="text-2xl font-black mb-2">Analytics Unavailable</h2>
                    <p className="text-sm text-slate-500 mb-8 italic">"{fetchError}"</p>
                    <button onClick={() => window.location.reload()} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all">Retry</button>
                </div>
            </Layout>
        );
    }

    const gpaPercent = (gpa / 4.0) * 100;

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto w-full space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Header */}
                <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-xl flex items-center gap-8">
                    <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-white">
                        <BarChart2 size={32} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-3">Analytics & Reports</h1>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Academic Performance Overview • Current Term</p>
                    </div>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: 'Cumulative GPA', value: gpa.toFixed(2), icon: <Star size={20} />, unit: '/ 4.0', color: 'blue' },
                        { label: 'Total Credits', value: totalCredits.toFixed(1), icon: <Award size={20} />, unit: 'CR', color: 'indigo' },
                        { label: 'Active Courses', value: enrollments.length, icon: <BookOpen size={20} />, unit: 'Modules', color: 'violet' },
                        { label: 'Graded Courses', value: gradedEnrollments.length, icon: <Target size={20} />, unit: 'Completed', color: 'emerald' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                            <div className={`p-3 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 border border-${stat.color}-100 inline-flex mb-6`}>
                                {stat.icon}
                            </div>
                            <div className="flex items-baseline gap-2 mb-1">
                                <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h4>
                                <span className="text-xs font-black text-slate-300 uppercase tracking-widest">{stat.unit}</span>
                            </div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* GPA Gauge */}
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
                        <div className="flex items-center gap-4 mb-10">
                            <TrendingUp size={20} className="text-slate-400" />
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">GPA Performance</h3>
                        </div>
                        <div className="flex flex-col items-center gap-8">
                            <div className="relative size-52">
                                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                    <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                                    <circle
                                        cx="50" cy="50" r="40"
                                        fill="none"
                                        stroke="#2563eb"
                                        strokeWidth="10"
                                        strokeDasharray={`${gpaPercent * 2.51} 251`}
                                        strokeLinecap="round"
                                        className="transition-all duration-1000"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-5xl font-black text-slate-900 tracking-tighter">{gpa.toFixed(2)}</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">GPA</span>
                                </div>
                            </div>
                            <div className="w-full grid grid-cols-4 gap-4 text-center">
                                {[
                                    { label: '3.5–4.0', badge: 'Dean\'s List', color: 'emerald' },
                                    { label: '3.0–3.4', badge: 'Honor', color: 'blue' },
                                    { label: '2.5–2.9', badge: 'Good', color: 'amber' },
                                    { label: '< 2.5', badge: 'At Risk', color: 'rose' },
                                ].map((tier, i) => (
                                    <div key={i} className={`p-3 rounded-2xl bg-${tier.color}-50 border border-${tier.color}-100`}>
                                        <p className={`text-[8px] font-black text-${tier.color}-600 uppercase tracking-widest`}>{tier.badge}</p>
                                        <p className="text-[9px] text-slate-400 mt-1">{tier.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Grade Distribution */}
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
                        <div className="flex items-center gap-4 mb-10">
                            <PieChart size={20} className="text-slate-400" />
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">Grade Distribution</h3>
                        </div>
                        {gradeDistribution.length === 0 ? (
                            <p className="text-center text-slate-300 font-bold py-20">No data available</p>
                        ) : (
                            <div className="space-y-4">
                                {gradeDistribution.map(({ grade, count }) => {
                                    const pct = Math.round((count / enrollments.length) * 100);
                                    const color = GRADE_COLORS[grade] || '#94a3b8';
                                    return (
                                        <div key={grade} className="flex items-center gap-5">
                                            <span className="w-14 text-[10px] font-black text-slate-600 uppercase tracking-widest text-right">{grade}</span>
                                            <div className="flex-1 h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-[2px]">
                                                <div
                                                    className="h-full rounded-full transition-all duration-1000"
                                                    style={{ width: `${pct}%`, backgroundColor: color }}
                                                />
                                            </div>
                                            <span className="w-10 text-[10px] font-black text-slate-400 tabular-nums">{count}×</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Department Breakdown */}
                {deptBreakdown.length > 0 && (
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
                        <div className="flex items-center gap-4 mb-10">
                            <BookOpen size={20} className="text-slate-400" />
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">Credits by Department</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {deptBreakdown.map(({ dept, credits, courses }) => (
                                <div key={dept} className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:bg-blue-50 hover:border-blue-100 transition-all group">
                                    <p className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-6">{dept}</p>
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <div className="flex items-baseline gap-1.5">
                                                <span className="text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{credits.toFixed(1)}</span>
                                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">CR</span>
                                            </div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{courses} Course{courses !== 1 ? 's' : ''}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
