import { useState, useEffect, useMemo } from 'react';
import {
    FileText, Clock, CheckCircle, AlertCircle,
    Loader2, BookOpen, Download, Upload, Filter, Search,
    ChevronRight, Calendar, Sparkles, MessageSquare
} from 'lucide-react';
import Layout from '../components/Layout';
import { getStudentAssignments } from '../api/assignmentService';
import { useAuth } from '../context/AuthProvider';

const STATUS_STYLING = {
    'PENDING': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', icon: <Clock size={14} /> },
    'SUBMITTED': { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-100', icon: <CheckCircle size={14} /> },
    'GRADED': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', icon: <Award size={14} /> },
    'OVERDUE': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', icon: <AlertCircle size={14} /> },
};

function Award({ size }) { return <CheckCircle size={size} />; } // Placeholder for Reward/Award icon if not in lucide

export default function Assignments() {
    const { user } = useAuth();
    const studentId = parseInt(user?.userId, 10) || 1;

    const [assignments, setAssignments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedAssignment, setSelectedAssignment] = useState(null);

    useEffect(() => {
        const fetch = async () => {
            try {
                setIsLoading(true);
                const data = await getStudentAssignments(studentId);
                setAssignments(data);
                if (data.length > 0) setSelectedAssignment(data[0]);
            } catch (err) {
                setFetchError('Failed to synchronize with central assignment node.');
            } finally {
                setIsLoading(false);
            }
        };
        fetch();
    }, [studentId]);

    const filteredAssignments = useMemo(() => {
        return assignments.filter(a => {
            const matchesSearch = a.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                a.courseCode?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesFilter = activeFilter === 'All' || a.status === activeFilter;
            return matchesSearch && matchesFilter;
        });
    }, [assignments, searchQuery, activeFilter]);

    if (isLoading) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center h-full py-40 gap-6">
                    <Loader2 size={48} className="animate-spin text-indigo-600 opacity-20" />
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] animate-pulse">Syncing Portal Node…</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto w-full flex gap-10 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">

                {/* Left Sidebar: List */}
                <div className="w-full max-w-sm shrink-0 space-y-8">
                    <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl space-y-10">
                        <div className="flex items-center gap-4">
                            <div className="size-16 rounded-[1.5rem] bg-slate-900 text-white flex items-center justify-center shadow-xl border-4 border-white">
                                <FileText size={24} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">Tasks</h1>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{assignments.length} Total Assignments</p>
                            </div>
                        </div>

                        <div className="relative group">
                            <Search size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
                            <input
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search tasks…"
                                className="w-full bg-slate-50 border-none rounded-2xl py-5 pl-14 pr-6 text-xs font-bold outline-none ring-4 ring-transparent focus:ring-indigo-600/5 transition-all"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {['All', 'PENDING', 'SUBMITTED', 'GRADED'].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setActiveFilter(f)}
                                    className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${activeFilter === f ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}
                                >{f}</button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 bg-white inline-block px-3 py-1 rounded-full border border-slate-100 shadow-sm relative z-10">Task Directory</h4>
                        <div className="space-y-3 relative">
                            <div className="absolute top-0 bottom-0 left-6 w-px bg-slate-100 z-0" />
                            {filteredAssignments.map(a => {
                                const active = selectedAssignment?.id === a.id;
                                const style = STATUS_STYLING[a.status] || STATUS_STYLING.PENDING;
                                return (
                                    <button
                                        key={a.id}
                                        onClick={() => setSelectedAssignment(a)}
                                        className={`w-full text-left p-6 rounded-[2rem] border transition-all duration-300 relative z-10 group flex items-start gap-4 ${active ? 'bg-white border-indigo-600 shadow-2xl translate-x-3' : 'bg-white/50 border-slate-100 hover:bg-white hover:border-slate-200 shadow-sm'}`}
                                    >
                                        <div className={`mt-1 size-3 rounded-full shrink-0 border-4 border-white shadow-sm transition-transform group-hover:scale-125 ${active ? 'bg-indigo-600' : 'bg-slate-200'}`} />
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-xs font-black truncate transition-colors ${active ? 'text-indigo-600' : 'text-slate-900'}`}>{a.title}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{a.courseCode}</span>
                                                <span className="text-slate-200">•</span>
                                                <span className={`text-[8px] font-black uppercase tracking-[0.2em] flex items-center gap-1 ${style.text}`}>{style.icon} {a.status}</span>
                                            </div>
                                        </div>
                                        <ChevronRight size={14} className={`mt-1.5 transition-all ${active ? 'text-indigo-600' : 'text-slate-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Main View: Details */}
                <div className="flex-1 space-y-10">
                    {selectedAssignment ? (
                        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-2xl overflow-hidden flex flex-col min-h-[800px]">
                            {/* Header Banner */}
                            <div className="bg-slate-900 p-16 relative overflow-hidden text-white">
                                <div className="absolute -top-24 -right-24 size-96 bg-indigo-500/10 rounded-full blur-[100px]" />
                                <div className="absolute top-12 right-12 flex gap-4">
                                    <div className={`px-6 py-2.5 rounded-2xl backdrop-blur-md border-[1.5px] border-white/10 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 ${STATUS_STYLING[selectedAssignment.status]?.bg.replace('bg-', 'bg-white/') || 'bg-white/5'}`}>
                                        {STATUS_STYLING[selectedAssignment.status]?.icon}
                                        {selectedAssignment.status}
                                    </div>
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <span className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-black text-indigo-300 uppercase tracking-[0.3em] border border-white/5">
                                        {selectedAssignment.courseCode} • {selectedAssignment.courseName || 'Core Syllabus'}
                                    </span>
                                    <h2 className="text-5xl font-black tracking-tight leading-none text-white max-w-2xl">{selectedAssignment.title}</h2>
                                    <div className="flex items-center gap-8 text-white/50">
                                        <div className="flex items-center gap-3">
                                            <Calendar size={18} className="text-indigo-400" />
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">Due Deadline</p>
                                                <p className="text-sm font-bold text-white tracking-tight">{new Date(selectedAssignment.dueDate).toLocaleDateString()} at 11:59 PM</p>
                                            </div>
                                        </div>
                                        <div className="w-px h-8 bg-white/10" />
                                        <div className="flex items-center gap-3">
                                            <MessageSquare size={18} className="text-emerald-400" />
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">Feedback Status</p>
                                                <p className="text-sm font-bold text-white tracking-tight">Waiting for Instructor</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-16 flex-1 space-y-16">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                                    <div className="lg:col-span-2 space-y-12">
                                        <section className="space-y-6">
                                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-4">
                                                Instructions
                                                <div className="flex-1 h-px bg-slate-100" />
                                            </h3>
                                            <div className="prose prose-slate max-w-none">
                                                <p className="text-lg text-slate-600 font-medium leading-relaxed italic border-l-8 border-indigo-500 pl-8 py-4 bg-slate-50 rounded-r-3xl">
                                                    {selectedAssignment.description || 'No detailed abstract available for this task node.'}
                                                </p>
                                            </div>
                                        </section>

                                        <section className="space-y-6">
                                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-4">
                                                Technical Resources
                                                <div className="flex-1 h-px bg-slate-100" />
                                            </h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {[
                                                    { name: 'Laboratory_Protocol.pdf', size: '1.2 MB', ext: 'PDF' },
                                                    { name: 'Dataset_Alpha_V2.csv', size: '4.8 MB', ext: 'DATA' }
                                                ].map((file, i) => (
                                                    <div key={i} className="flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-2xl group hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-600/5 transition-all cursor-pointer">
                                                        <div className="size-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                                                            <Download size={20} />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="text-xs font-black text-slate-900 tracking-tight">{file.name}</p>
                                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{file.size} • {file.ext}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </div>

                                    <div className="space-y-10">
                                        {/* Submission Card */}
                                        <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group shadow-2xl shadow-indigo-600/20">
                                            <div className="absolute -top-12 -right-12 size-48 bg-indigo-500/20 rounded-full blur-[80px]" />
                                            <div className="relative z-10 text-center">
                                                <div className="size-20 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-white/5">
                                                    <Upload size={32} className="text-indigo-400" />
                                                </div>
                                                <h4 className="text-xl font-black tracking-tight mb-2">Node Transmission</h4>
                                                <p className="text-xs text-white/50 font-medium mb-10 leading-relaxed">Solidify your progress by uploading the finalized dataset.</p>

                                                <div className="space-y-3">
                                                    <button className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-indigo-600/30">Select Artifact</button>
                                                    <p className="text-[8px] font-black text-white/30 uppercase tracking-widest">Supports PDF, ZIP, SQL (Max 20MB)</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Feedback Card */}
                                        <div className="bg-emerald-50 rounded-[3rem] p-10 border border-emerald-100 relative overflow-hidden">
                                            <Sparkles size={24} className="text-emerald-300 absolute -top-2 right-6" />
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className="size-10 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-sm">
                                                    <MessageSquare size={16} />
                                                </div>
                                                <h4 className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">Faculty Commentary</h4>
                                            </div>
                                            <p className="text-xs text-emerald-900/70 font-medium leading-relaxed italic">
                                                "Submission verified. Waiting for final cohort metrics to calculate cumulative ranking."
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full bg-white rounded-[4rem] border border-slate-100 flex flex-col items-center justify-center gap-8 text-center p-20 opacity-40">
                            <BookOpen size={120} className="text-slate-100" />
                            <div className="space-y-2">
                                <h3 className="text-3xl font-black text-slate-800 tracking-tighter">Null Assignment Node</h3>
                                <p className="text-sm text-slate-400 font-bold uppercase tracking-widest leading-loose">Select a task from the directory to initialize view</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
