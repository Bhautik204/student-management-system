import { useState, useEffect } from 'react';
import {
    Users, BookOpen, GraduationCap,
    TrendingUp, Loader2, XCircle,
    ArrowUpRight, ArrowDownRight,
    Download, LayoutGrid, Activity,
    PieChart, Bell, Zap, Database
} from 'lucide-react';
import Layout from '../components/Layout';
import RecentActivities from '../components/RecentActivities';
import DepartmentDistribution from '../components/DepartmentDistribution';
import PendingApprovals from '../components/PendingApprovals';
import { getSystemStats } from '../api/adminService';

const Card = ({ title, value, trend, icon: Icon, colorClass, bgColorClass, delay }) => (
    <div className={`bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden`}>
        <div className={`absolute -right-6 -top-6 size-20 ${bgColorClass} rounded-full blur-2xl group-hover:scale-150 transition-all opacity-40`} />
        <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
                <div className={`p-3 rounded-lg bg-white border border-slate-100 shadow-sm ${colorClass} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-[4px] border text-[10px] font-semibold uppercase tracking-widest ${trend > 0 ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-rose-50 border-rose-100 text-rose-600'}`}>
                        {trend > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest leading-none mb-1">{title}</p>
                <p className="text-3xl font-bold text-slate-900 tracking-tight">{value}</p>
            </div>
            <div className="mt-5 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${colorClass.replace('text-', 'bg-')} w-2/3 rounded-full opacity-40`} />
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const data = await getSystemStats();
                setStats(data);
            } catch (err) {
                setError(err.friendlyMessage || 'Failed to load system metrics.');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <Layout fullHeight>
                <div className="flex flex-col items-center justify-center h-full gap-6">
                    <div className="relative">
                        <Loader2 size={48} className="animate-spin text-primary opacity-20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="size-3 bg-primary rounded-full animate-bounce" />
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Aggregating Global Metrics…</p>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-20 p-10 bg-white rounded-lg border border-rose-100 text-center shadow-xl">
                    <div className="p-4 bg-rose-50 rounded-[4px] text-rose-500 mb-4 inline-block"><Bell size={32} /></div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-2">System Error</h2>
                    <p className="text-sm text-slate-500 mb-8">{error}</p>
                    <button onClick={() => window.location.reload()} className="px-8 py-3 bg-[#1A237E] text-white rounded-[4px] text-sm font-semibold hover:bg-[#121858] transition-all shadow-sm">Retry</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
                {/* Admin Page Header */}
                <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <div className="p-4 bg-[#1A237E] text-white rounded-[4px] shadow-md">
                            <Zap size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold text-slate-900 mb-1">Admin Dashboard</h1>
                            <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#1A237E] uppercase tracking-wider">
                                    <Database size={11} className="text-[#2979FF]" />
                                    University Management System
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="px-5 h-10 bg-white border border-slate-200 text-slate-600 rounded-[4px] text-sm font-medium hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                            <Download size={15} /> Export Audit
                        </button>
                        <button className="px-6 h-10 bg-[#2979FF] text-white rounded-[4px] text-sm font-medium hover:bg-[#1565C0] transition-all shadow-sm flex items-center gap-2">
                            Quick Action <ArrowUpRight size={15} />
                        </button>
                    </div>
                </div>

                {/* Performance Cluster */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <Card
                        title="Aggregated Students"
                        value={stats?.totalStudents?.toLocaleString() ?? '—'}
                        trend={5.2}
                        icon={Users}
                        bgColorClass="bg-blue-600/10"
                        colorClass="text-blue-600"
                        delay="0"
                    />
                    <Card
                        title="Active Modules"
                        value={stats?.totalCourses?.toLocaleString() ?? '—'}
                        trend={12.0}
                        icon={BookOpen}
                        bgColorClass="bg-emerald-600/10"
                        colorClass="text-emerald-600"
                        delay="150"
                    />
                    <Card
                        title="Teaching Nodes"
                        value={stats?.totalFaculty?.toLocaleString() ?? '—'}
                        trend={-1.8}
                        icon={GraduationCap}
                        bgColorClass="bg-indigo-600/10"
                        colorClass="text-indigo-600"
                        delay="300"
                    />
                    <Card
                        title="Awaiting Syncs"
                        value={stats?.pendingActions?.toLocaleString() ?? '—'}
                        icon={TrendingUp}
                        bgColorClass="bg-amber-600/10"
                        colorClass="text-amber-600"
                        delay="450"
                    />
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column */}
                    <div className="lg:col-span-8 space-y-8">
                        <section>
                            <div className="flex items-center justify-between mb-4 px-1">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-[#1A237E] rounded-[4px] text-white shadow-sm"><Activity size={16} /></div>
                                    <h3 className="text-base font-semibold text-slate-900">Recent Campus Activity</h3>
                                </div>
                                <button className="text-xs font-medium text-[#2979FF] hover:underline">Full History</button>
                            </div>
                            <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
                                <RecentActivities activities={stats?.recentActivities} />
                            </div>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-4 space-y-8">
                        <section>
                            <div className="flex items-center gap-2 mb-4 px-1">
                                <PieChart size={15} className="text-slate-400" />
                                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Department Distribution</h3>
                            </div>
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                                <DepartmentDistribution />
                            </div>
                        </section>

                        <section>
                            <div className="flex items-center gap-2 mb-4 px-1">
                                <LayoutGrid size={15} className="text-slate-400" />
                                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Pending Approvals</h3>
                            </div>
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                                <PendingApprovals />
                            </div>
                        </section>

                        {/* System Health */}
                        <div className="bg-[#1A237E] rounded-lg p-6 text-white">
                            <h4 className="text-xs font-semibold text-[#2979FF] uppercase tracking-wider mb-4">Module Health</h4>
                            <div className="space-y-4">
                                {['Database Optimization', 'Network Reliability', 'Static Assets'].map((item) => (
                                    <div key={item} className="space-y-1.5">
                                        <div className="flex justify-between text-xs font-medium text-slate-300">
                                            <span>{item}</span>
                                            <span className="text-white">99.9%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-emerald-400 w-[99%] rounded-full" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
