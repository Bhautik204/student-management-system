import { useState, useEffect, useMemo } from 'react';
import {
    GraduationCap, BookOpen, Star, Clock,
    Loader2, AlertCircle, Award, TrendingUp, Download,
    Calendar, ChevronRight, FileText
} from 'lucide-react';
import Layout from '../components/Layout';
import { getStudentTranscript } from '../api/studentService';
import { getStudentById } from '../api/studentService';
import { useAuth } from '../context/AuthProvider';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';

const GRADE_COLOR = (grade) => {
    if (['A', 'A-'].includes(grade)) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (['B+', 'B', 'B-'].includes(grade)) return 'text-blue-600 bg-blue-50 border-blue-100';
    if (['C+', 'C', 'C-'].includes(grade)) return 'text-amber-600 bg-amber-50 border-amber-100';
    if (['D+', 'D', 'F'].includes(grade)) return 'text-rose-600 bg-rose-50 border-rose-100';
    return 'text-slate-500 bg-slate-50 border-slate-100';
};

export default function StudentTranscript() {
    const { user } = useAuth();
    const studentId = parseInt(user?.userId, 10) || 1;

    const [student, setStudent] = useState(null);
    const [transcript, setTranscript] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                setIsLoading(true);
                const [studentData, transcriptData] = await Promise.all([
                    getStudentById(studentId),
                    getStudentTranscript(studentId)
                ]);
                setStudent(studentData);
                setTranscript(transcriptData);
            } catch (err) {
                setFetchError(err.friendlyMessage || 'Failed to load transcript.');
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [studentId]);

    const chartData = useMemo(() => {
        if (!transcript?.semesters) return [];
        return [...transcript.semesters].reverse().map(sem => ({
            name: `${sem.semester} ${sem.year}`,
            gpa: sem.semesterGpa,
            credits: sem.semesterCredits
        }));
    }, [transcript]);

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
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Generating Formal Transcript…</p>
                </div>
            </Layout>
        );
    }

    if (fetchError) {
        return (
            <Layout>
                <div className="max-w-xl mx-auto mt-20 p-12 bg-white rounded-[3rem] text-center border border-rose-100 shadow-2xl">
                    <div className="p-5 bg-rose-50 rounded-[2rem] text-rose-500 mb-6 inline-block"><AlertCircle size={40} /></div>
                    <h2 className="text-2xl font-black mb-2">Transcript Unavailable</h2>
                    <p className="text-sm text-slate-500 mb-8 italic">"{fetchError}"</p>
                    <button onClick={() => window.location.reload()} className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all">Retry</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-5xl mx-auto w-full space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Header */}
                <div className="bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                        <FileText size={200} />
                    </div>
                    <div className="flex items-center gap-8 relative z-10">
                        <div className="p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl border-4 border-white">
                            <GraduationCap size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-3">Academic Transcript</h1>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{student?.name} • {student?.department}</p>
                        </div>
                    </div>
                    <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all flex items-center gap-3 shadow-xl shadow-slate-900/10 relative z-10">
                        <Download size={16} /> Export Official PDF
                    </button>
                </div>

                {/* Dashboard Stats & Performance Chart */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Stats */}
                    <div className="space-y-6">
                        {[
                            { label: 'Cumulative GPA', value: transcript?.cumulativeGpa?.toFixed(2), icon: <Star size={20} />, unit: '/ 4.0', color: 'blue' },
                            { label: 'Total Credits', value: transcript?.totalCredits, icon: <Award size={20} />, unit: 'CR', color: 'indigo' },
                            { label: 'Semesters', value: transcript?.semesters?.length || 0, icon: <Calendar size={20} />, unit: 'Terms', color: 'emerald' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
                                <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 border border-${stat.color}-100 shadow-sm`}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h4>
                                        <span className="text-xs font-black text-slate-300 uppercase tracking-widest">{stat.unit}</span>
                                    </div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Performance History Chart */}
                    <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight">GPA Progression</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Historical Performance</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="size-2 bg-blue-600 rounded-full" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">GPA per Term</span>
                            </div>
                        </div>
                        <div className="flex-1 min-h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }}
                                        dy={10}
                                    />
                                    <YAxis
                                        domain={[0, 4]}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 9, fontWeight: 900, fill: '#94a3b8' }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '1rem' }}
                                        itemStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                                    />
                                    <Area type="monotone" dataKey="gpa" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorGpa)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Semester Breakdown */}
                <div className="space-y-10">
                    {transcript?.semesters?.map((sem, sIdx) => (
                        <div key={sIdx} className="bg-white rounded-[3.5rem] border border-slate-100 shadow-xl overflow-hidden">
                            <div className="p-10 border-b border-slate-50 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-6">
                                    <div className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-slate-900/10">
                                        {sem.semester} {sem.year}
                                    </div>
                                    <div className="h-10 w-px bg-slate-200" />
                                    <div>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-2xl font-black text-slate-900">{sem.semesterGpa?.toFixed(2)}</span>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Term GPA</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-sm font-black text-slate-900">{sem.semesterCredits} Credits</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hours Earned</p>
                                    </div>
                                    <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-400">
                                        <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-slate-50">
                                            <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Course Code</th>
                                            <th className="px-10 py-5 text-left text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Course Title</th>
                                            <th className="px-10 py-5 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Credits</th>
                                            <th className="px-10 py-5 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Grade</th>
                                            <th className="px-10 py-5 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Points</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {sem.courses.map((course, cIdx) => (
                                            <tr key={cIdx} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-10 py-6">
                                                    <span className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-slate-200/50">
                                                        {course.courseCode}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6">
                                                    <p className="text-sm font-black text-slate-900">{course.title}</p>
                                                </td>
                                                <td className="px-10 py-6 text-center text-sm font-black text-slate-600 italic">
                                                    {course.credits?.toFixed(1)}
                                                </td>
                                                <td className="px-10 py-6 text-center">
                                                    <span className={`px-4 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest shadow-sm ${GRADE_COLOR(course.grade)}`}>
                                                        {course.grade}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6 text-center text-sm font-black text-slate-900 tracking-tighter">
                                                    {['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'].includes(course.grade) ?
                                                        (course.credits * (
                                                            course.grade === 'A' ? 4.0 :
                                                                course.grade === 'A-' ? 3.7 :
                                                                    course.grade === 'B+' ? 3.3 :
                                                                        course.grade === 'B' ? 3.0 :
                                                                            course.grade === 'B-' ? 2.7 :
                                                                                course.grade === 'C+' ? 2.3 :
                                                                                    course.grade === 'C' ? 2.0 :
                                                                                        course.grade === 'C-' ? 1.7 :
                                                                                            course.grade === 'D+' ? 1.3 :
                                                                                                course.grade === 'D' ? 1.0 : 0.0
                                                        )).toFixed(2) : '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
