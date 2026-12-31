import { useState, useEffect, useCallback, useMemo } from 'react';
import {
    Users, Plus, Loader2, Pencil, Trash2,
    CheckCircle, XCircle, X, AlertTriangle,
    Search, Filter, Download as DownloadIcon,
    Mail, GraduationCap, Building2, ChevronRight,
    MoreHorizontal
} from 'lucide-react';
import Layout from '../components/Layout';
import {
    getAllStudents,
    createStudent,
    updateStudent,
    deleteStudent,
} from '../api/studentService';

// ─── Toast Component ────────────────────────────────────────────────────────

function Toast({ toasts, onDismiss }) {
    return (
        <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
            {toasts.map(t => (
                <div
                    key={t.id}
                    className={`
                        pointer-events-auto flex items-center gap-4 px-5 py-4 rounded-2xl shadow-2xl
                        border backdrop-blur-md text-sm font-semibold min-w-[320px] max-w-md
                        animate-in slide-in-from-right-10 duration-300
                        ${t.type === 'success'
                            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-900 shadow-emerald-500/10'
                            : 'bg-rose-50/90 border-rose-200 text-rose-900 shadow-rose-500/10'}
                    `}
                >
                    <div className={`p-2 rounded-xl ${t.type === 'success' ? 'bg-emerald-200/50' : 'bg-rose-200/50'}`}>
                        {t.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
                    </div>
                    <span className="flex-1 leading-snug">{t.message}</span>
                    <button onClick={() => onDismiss(t.id)} className="opacity-40 hover:opacity-100 transition-opacity">
                        <X size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
}

// ─── Confirm Delete Modal ───────────────────────────────────────────────────

function ConfirmModal({ student, onConfirm, onCancel, isDeleting }) {
    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[110] flex items-center justify-center p-4">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md p-8 border border-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full blur-3xl opacity-50 -mr-16 -mt-16" />
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="p-5 bg-rose-50 rounded-[2rem] mb-6 text-rose-600 shadow-xl shadow-rose-200/50 border-4 border-white">
                        <AlertTriangle size={32} />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Secure Deletion</h2>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8 max-w-[280px]">
                        Are you certain you wish to purge <span className="font-bold text-slate-900">{student.name}</span> from the central records? This action is irreversible.
                    </p>
                    <div className="flex flex-col w-full gap-3">
                        <button
                            onClick={onConfirm}
                            disabled={isDeleting}
                            className="bg-rose-600 hover:bg-rose-700 text-white py-4 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-rose-200 disabled:opacity-50"
                        >
                            {isDeleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                            Proceed with Purge
                        </button>
                        <button
                            onClick={onCancel}
                            className="py-4 text-slate-400 hover:text-slate-600 text-sm font-bold transition-colors"
                        >
                            Abort Action
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Student Form Panel ─────────────────────────────────────────────────────

function StudentFormPanel({ title, initial = {}, onSave, onCancel, isSubmitting }) {
    const [form, setForm] = useState({
        name: initial.name ?? '',
        email: initial.email ?? '',
        username: initial.username ?? '',
        password: '',
        department: initial.department ?? '',
    });

    const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

    const inputCls =
        'w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all placeholder:text-slate-400';
    const labelCls = 'block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.15em] px-1';

    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl relative overflow-hidden mb-12 animate-in zoom-in-95 duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h2>
                    <button onClick={onCancel} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                        <X size={20} />
                    </button>
                </div>
                <form
                    onSubmit={(e) => { e.preventDefault(); onSave(form); }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <div className="md:col-span-2">
                        <label className={labelCls}>Full Legal Name</label>
                        <div className="relative">
                            <Users size={18} className="absolute left-4 top-3.5 text-slate-400" />
                            <input required type="text" value={form.name} onChange={set('name')}
                                className={`${inputCls} pl-12`} placeholder="e.g. Alexander Hamilton" />
                        </div>
                    </div>
                    <div>
                        <label className={labelCls}>Institutional Email</label>
                        <div className="relative">
                            <Mail size={18} className="absolute left-4 top-3.5 text-slate-400" />
                            <input required type="email" value={form.email} onChange={set('email')}
                                className={`${inputCls} pl-12`} placeholder="e.g. alex.h@edu.enterprise" />
                        </div>
                    </div>
                    <div>
                        <label className={labelCls}>Credential ID (Username)</label>
                        <input required type="text" value={form.username} onChange={set('username')}
                            className={inputCls} placeholder="e.g. alex_h" />
                    </div>
                    <div>
                        <label className={labelCls}>Security Key (Password)</label>
                        <input type="password" value={form.password} onChange={set('password')}
                            className={inputCls} placeholder={initial.id ? "Leave empty to retain existing" : "Min 8 characters"} required={!initial.id} />
                    </div>
                    <div>
                        <label className={labelCls}>Academic Faculty (Department)</label>
                        <div className="relative">
                            <Building2 size={18} className="absolute left-4 top-3.5 text-slate-400" />
                            <input required type="text" value={form.department} onChange={set('department')}
                                className={`${inputCls} pl-12`} placeholder="e.g. Applied Physics" />
                        </div>
                    </div>

                    <div className="md:col-span-2 flex justify-end gap-3 mt-4 pt-6 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-6 py-3 text-slate-500 hover:text-slate-900 text-sm font-bold transition-colors"
                        >
                            Dismiss
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-2xl text-sm font-black flex items-center gap-2 transition-all active:scale-95 shadow-[0_12px_24px_-6px_rgba(19,91,236,0.25)] disabled:opacity-50"
                        >
                            {isSubmitting ? <Loader2 size={18} className="animate-spin text-white" /> : <Plus size={18} />}
                            Synchronize Profile
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function StudentList() {
    const [students, setStudents] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);

    // Panel / modal state
    const [showAdd, setShowAdd] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    // Submitting flags
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // Toast stack
    const [toasts, setToasts] = useState([]);

    // ── Toast helpers ────────────────────────────────────────────────────────
    const addToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
    }, []);
    const dismissToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

    // ── Fetch ──────────────────────────────────────────────────────────────────
    const fetchStudents = useCallback(async () => {
        try {
            setIsLoading(true);
            setFetchError(null);
            const data = await getAllStudents();
            setStudents(data);
        } catch (err) {
            setFetchError(err.friendlyMessage || 'Failed to synchronize with central node.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchStudents(); }, [fetchStudents]);

    // ── Filtering ──────────────────────────────────────────────────────────────
    const filteredStudents = useMemo(() => {
        if (!searchQuery) return students;
        const q = searchQuery.toLowerCase();
        return students.filter(s =>
            s.name.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q) ||
            s.department?.toLowerCase().includes(q)
        );
    }, [students, searchQuery]);

    // ── Create ─────────────────────────────────────────────────────────────────
    const handleCreate = async (form) => {
        try {
            setIsCreating(true);
            const created = await createStudent(form);
            setStudents(prev => [created, ...prev]);
            setShowAdd(false);
            addToast(`Student profiling for "${created.name}" completed successfully.`);
        } catch (err) {
            addToast(err.friendlyMessage || 'Profile creation rejected.', 'error');
        } finally {
            setIsCreating(false);
        }
    };

    // ── Update ─────────────────────────────────────────────────────────────────
    const handleUpdate = async (form) => {
        try {
            setIsUpdating(true);
            const updated = await updateStudent(editTarget.id, form);
            setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
            setEditTarget(null);
            addToast(`Operational parameters for "${updated.name}" updated.`);
        } catch (err) {
            addToast(err.friendlyMessage || 'Backend update failed.', 'error');
        } finally {
            setIsUpdating(false);
        }
    };

    // ── Delete ─────────────────────────────────────────────────────────────────
    const handleDelete = async () => {
        try {
            setIsDeleting(true);
            await deleteStudent(deleteTarget.id);
            setStudents(prev => prev.filter(s => s.id !== deleteTarget.id));
            addToast(`Records for ${deleteTarget.name} have been purged.`);
            setDeleteTarget(null);
        } catch (err) {
            addToast(err.friendlyMessage || 'Purge request rejected.', 'error');
            setDeleteTarget(null);
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Layout>
            <Toast toasts={toasts} onDismiss={dismissToast} />

            {deleteTarget && (
                <ConfirmModal
                    student={deleteTarget}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteTarget(null)}
                    isDeleting={isDeleting}
                />
            )}

            <div className="p-4 md:p-8 space-y-10 max-w-7xl mx-auto animate-in fade-in duration-700">

                {/* Page Header Component */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-100 pb-10">
                    <div className="flex items-center gap-6">
                        <div className="p-5 bg-gradient-to-br from-primary to-blue-700 text-white rounded-[2rem] shadow-2xl shadow-primary/20">
                            <GraduationCap size={32} />
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-2">Registry</h1>
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-primary group-hover:text-primary transition-colors">Digital Faculty Members</p>
                                <span className="text-slate-300 font-light">•</span>
                                <p className="text-sm text-slate-400 font-medium">
                                    {isLoading ? 'Verifying node status…' : `${students.length} Total Identities`}
                                </p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => { setShowAdd(v => !v); setEditTarget(null); }}
                        className="h-14 bg-primary hover:bg-primary/90 text-white px-8 rounded-2xl text-sm font-black flex items-center justify-center gap-3 shadow-[0_15px_30px_-5px_rgba(19,91,236,0.30)] transition-all active:scale-95"
                    >
                        <Plus size={20} /> Deploy New Student
                    </button>
                </div>

                {/* Sub-Header Toolbar */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full max-w-md group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Rapid search by name, department, or email…"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-[1.25rem] py-3.5 pl-12 pr-4 text-sm font-medium outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-3.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-primary hover:border-primary/30 transition-all hover:bg-primary/5">
                            <Filter size={18} />
                        </button>
                        <button className="p-3.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-primary hover:border-primary/30 transition-all hover:bg-primary/5">
                            <DownloadIcon size={18} />
                        </button>
                    </div>
                </div>

                {/* Notification Area for Form */}
                {showAdd && (
                    <StudentFormPanel
                        title="Enroll Digital Identity"
                        onSave={handleCreate}
                        onCancel={() => setShowAdd(false)}
                        isSubmitting={isCreating}
                    />
                )}

                {editTarget && (
                    <StudentFormPanel
                        title={`Refactor — ${editTarget.name}`}
                        initial={editTarget}
                        onSave={handleUpdate}
                        onCancel={() => setEditTarget(null)}
                        isSubmitting={isUpdating}
                    />
                )}

                {/* Data Representation */}
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-4">
                        <div className="relative">
                            <Loader2 size={56} className="animate-spin text-primary opacity-20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="size-3 bg-primary rounded-full animate-bounce" />
                            </div>
                        </div>
                        <p className="text-sm font-black text-slate-400 uppercase tracking-widest animate-pulse">Establishing Secure Stream…</p>
                    </div>
                ) : fetchError ? (
                    <div className="max-w-2xl mx-auto bg-rose-50 border border-rose-100 p-8 rounded-[2rem] text-center shadow-xl shadow-rose-500/5">
                        <div className="inline-flex p-4 bg-rose-100 rounded-2xl text-rose-600 mb-4 border-2 border-white shadow-lg"><XCircle size={32} /></div>
                        <h3 className="text-xl font-black text-slate-900 mb-2">Network Handshake Failed</h3>
                        <p className="text-rose-600 font-medium mb-8 leading-relaxed">{fetchError}</p>
                        <button
                            onClick={fetchStudents}
                            className="bg-slate-900 text-white px-8 py-3 rounded-xl text-sm font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20"
                        >
                            Retry Handshake
                        </button>
                    </div>
                ) : filteredStudents.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100 shadow-inner">
                        <div className="relative mb-6 inline-block">
                            <Users size={64} className="mx-auto text-slate-200" />
                            <div className="absolute -bottom-2 -right-2 bg-slate-100 p-2 rounded-lg text-slate-400"><Search size={16} /></div>
                        </div>
                        <h3 className="text-xl font-black text-slate-800">No identities located</h3>
                        <p className="text-sm text-slate-400 mt-2 font-medium max-w-sm mx-auto">None of the existing records match your current query parameters.</p>
                        <button onClick={() => setSearchQuery('')} className="mt-8 text-primary font-bold hover:underline text-sm uppercase tracking-widest">Clear Current Filters</button>
                    </div>
                ) : (
                    <div className="bg-white rounded-[2.5rem] border border-slate-200/60 overflow-hidden shadow-2xl shadow-slate-200/40 animate-in slide-in-from-bottom-5 duration-700">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[900px]">
                                <thead>
                                    <tr className="bg-slate-50/80 border-b border-slate-100">
                                        <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Node Identity</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Deployment Info</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Academic Faculty</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Current State</th>
                                        <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">System Control</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredStudents.map(student => (
                                        <tr
                                            key={student.id}
                                            className="group hover:bg-primary/[0.015] transition-all cursor-default"
                                        >
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="size-12 rounded-2xl bg-gradient-to-tr from-slate-100 to-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
                                                        <span className="text-xs font-black text-slate-800 italic">#{student.id}</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{student.name}</p>
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mt-0.5">Verified Profile</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Mail size={14} className="text-primary/50" />
                                                    <span className="text-sm font-medium">{student.email}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-slate-400 mt-1">
                                                    <span className="text-[10px] font-bold uppercase">ID: {student.username}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="size-2 rounded-full bg-primary/20" />
                                                    <span className="text-sm font-bold text-slate-700">{student.department || 'Unassigned'}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className={`
                                                    inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-tight
                                                    ${student.id % 5 === 0 ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100'}
                                                `}>
                                                    <div className={`size-1.5 rounded-full ${student.id % 5 === 0 ? 'bg-amber-500' : 'bg-emerald-500'} animate-pulse`} />
                                                    {student.id % 5 === 0 ? 'On Probation' : 'Active Compliance'}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                                                    <button
                                                        onClick={() => { setEditTarget(student); setShowAdd(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                                        className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-primary hover:border-primary/50 hover:shadow-lg transition-all"
                                                        title="Modify Identity"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteTarget(student)}
                                                        className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-rose-600 hover:border-rose-200 hover:shadow-lg transition-all"
                                                        title="Purge Identity"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-300 hover:text-slate-600 hover:border-slate-300 transition-all">
                                                        <MoreHorizontal size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
