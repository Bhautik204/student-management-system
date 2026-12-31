import { useState, useEffect } from 'react';
import {
    CheckCircle2, XCircle, Clock, Search,
    Filter, Loader2, AlertCircle, GraduationCap,
    BookOpen, Trash2, Mail, Users
} from 'lucide-react';
import Layout from '../components/Layout';
import { getAllEnrollments, updateEnrollmentStatus, cancelEnrollment } from '../api/enrollmentService';

export default function Enrollments() {
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filterStatus, setFilterStatus] = useState('PENDING');
    const [searchQuery, setSearchQuery] = useState('');
    const [processing, setProcessing] = useState({});

    const fetchEnrollments = async () => {
        try {
            setLoading(true);
            const data = await getAllEnrollments();
            setEnrollments(data);
        } catch (err) {
            setError(err.friendlyMessage || "Failed to retrieve enrollment stack.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const handleAction = async (id, status) => {
        try {
            setProcessing(prev => ({ ...prev, [id]: true }));
            if (status === 'DELETE') {
                await cancelEnrollment(id);
            } else {
                await updateEnrollmentStatus(id, status);
            }
            await fetchEnrollments();
        } catch (err) {
            alert(err.friendlyMessage || "Operation failed.");
        } finally {
            setProcessing(prev => ({ ...prev, [id]: false }));
        }
    };

    const filtered = enrollments.filter(e => {
        const matchesStatus = filterStatus === 'ALL' || e.enrollmentStatus === filterStatus;
        const matchesSearch = e.student?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            e.course?.courseCode?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    if (loading && enrollments.length === 0) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center h-full py-40 gap-4">
                    <Loader2 size={40} className="animate-spin text-blue-600 opacity-20" />
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest animate-pulse">Establishing Registry Connection…</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto space-y-10 pb-20 animate-in fade-in duration-700">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-blue-600/5">
                    <div className="flex items-center gap-8">
                        <div className="p-6 bg-slate-900 text-white rounded-[2rem] shadow-2xl">
                            <GraduationCap size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Enrollment Matrix</h1>
                            <div className="flex items-center gap-2">
                                <span className={`size-2 rounded-full ${enrollments.some(e => e.enrollmentStatus === 'PENDING') ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'}`} />
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    {enrollments.filter(e => e.enrollmentStatus === 'PENDING').length} Actions Required
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex bg-slate-50 p-2 rounded-[2rem] border border-slate-100">
                        {['PENDING', 'APPROVED', 'REJECTED', 'ALL'].map(s => (
                            <button
                                key={s}
                                onClick={() => setFilterStatus(s)}
                                className={`px-8 h-12 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${filterStatus === s ? 'bg-white text-slate-900 shadow-md ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Search */}
                <div className="max-w-md relative group">
                    <Search size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search by candidate or module code…"
                        className="w-full h-16 pl-18 pr-6 bg-white border border-slate-100 rounded-[2rem] text-sm font-black text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-blue-600/5 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50/50 border-b border-slate-100">
                                    <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Application Node</th>
                                    <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Modules Requested</th>
                                    <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">State</th>
                                    <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Operational Control</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filtered.map(enr => (
                                    <tr key={enr.id} className="group hover:bg-slate-50/50 transition-colors">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="size-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-xl italic">
                                                    #{enr.student?.id}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-900">{enr.student?.name}</p>
                                                    <div className="flex items-center gap-2 text-slate-400 mt-1">
                                                        <Mail size={12} />
                                                        <span className="text-[10px] font-bold tracking-tight uppercase">{enr.student?.email}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
                                                    <BookOpen size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-black text-slate-900 uppercase tracking-widest">{enr.course?.courseCode}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 mt-0.5">{enr.course?.title}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className={`
                                                inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[9px] font-black uppercase tracking-widest
                                                ${enr.enrollmentStatus === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                    enr.enrollmentStatus === 'REJECTED' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                        'bg-amber-50 text-amber-700 border-amber-100'}
                                            `}>
                                                <div className={`size-1.5 rounded-full ${enr.enrollmentStatus === 'APPROVED' ? 'bg-emerald-500' : enr.enrollmentStatus === 'REJECTED' ? 'bg-rose-500' : 'bg-amber-500 animate-pulse'}`} />
                                                {enr.enrollmentStatus}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                                                {enr.enrollmentStatus === 'PENDING' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleAction(enr.id, 'APPROVED')}
                                                            disabled={processing[enr.id]}
                                                            className="h-10 px-6 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all flex items-center gap-2"
                                                        >
                                                            {processing[enr.id] ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle2 size={14} />} Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleAction(enr.id, 'REJECTED')}
                                                            disabled={processing[enr.id]}
                                                            className="h-10 px-6 bg-rose-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-rose-700 shadow-lg shadow-rose-500/20 active:scale-95 transition-all flex items-center gap-2"
                                                        >
                                                            {processing[enr.id] ? <Loader2 size={12} className="animate-spin" /> : <XCircle size={14} />} Reject
                                                        </button>
                                                    </>
                                                )}
                                                {enr.enrollmentStatus !== 'PENDING' && (
                                                    <button
                                                        onClick={() => handleAction(enr.id, 'DELETE')}
                                                        disabled={processing[enr.id]}
                                                        className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-rose-600 hover:border-rose-100 rounded-xl transition-all"
                                                        title="Purge Record"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-24 text-center">
                                            <div className="flex flex-col items-center gap-6 opacity-20">
                                                <Clock size={64} />
                                                <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Historical Data Recorded</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
