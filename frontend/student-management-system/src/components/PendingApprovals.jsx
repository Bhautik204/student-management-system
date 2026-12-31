import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { getPendingEnrollments, updateEnrollmentStatus } from '../api/adminService';

export default function PendingApprovals() {
    const [approvals, setApprovals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionInProgress, setActionInProgress] = useState(null);

    useEffect(() => {
        const fetchPending = async () => {
            try {
                setLoading(true);
                const data = await getPendingEnrollments();
                setApprovals(data);
            } catch (err) {
                console.error('Failed to load pending approvals:', err.friendlyMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchPending();
    }, []);

    const handleAction = async (id, status) => {
        try {
            setActionInProgress(id);
            await updateEnrollmentStatus(id, status);
            setApprovals(prev => prev.filter(a => a.id !== id));
        } catch (err) {
            console.error(`Failed to ${status.toLowerCase()} enrollment:`, err.friendlyMessage);
        } finally {
            setActionInProgress(null);
        }
    };

    if (loading) {
        return (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-center py-12">
                <Loader2 size={24} className="animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Pending Approvals</h3>
                <span className="w-6 h-6 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center text-[10px] font-bold">
                    {String(approvals.length).padStart(2, '0')}
                </span>
            </div>

            <div className="space-y-4">
                {approvals.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-4">No pending approvals.</p>
                ) : (
                    approvals.map((item) => (
                        <div
                            key={item.id}
                            className="p-3 bg-slate-50 rounded-lg border border-slate-200"
                        >
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tight">
                                    {item.student?.name || 'Student'} → {item.course?.title || 'Course'}
                                </h4>
                                <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                                    #{item.id}
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mb-3">
                                {item.student?.department || 'Unknown Dept'} • {item.course?.courseCode || ''}
                            </p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleAction(item.id, 'APPROVED')}
                                    disabled={actionInProgress === item.id}
                                    className="flex-1 py-1.5 text-[10px] font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
                                >
                                    {actionInProgress === item.id && <Loader2 size={10} className="animate-spin" />}
                                    Approve
                                </button>
                                <button
                                    onClick={() => handleAction(item.id, 'REJECTED')}
                                    disabled={actionInProgress === item.id}
                                    className="flex-1 py-1.5 text-[10px] font-bold border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-50"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
