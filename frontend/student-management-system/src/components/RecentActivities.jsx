import React from 'react';
import { User, BookOpen, Clock, AlertCircle } from 'lucide-react';

const statusStyles = {
    COMPLETED: 'bg-emerald-100 text-emerald-700',
    PENDING: 'bg-amber-100 text-amber-700',
    PROCESSING: 'bg-blue-100 text-blue-700',
};

export default function RecentActivities({ activities = [] }) {
    const isLoading = !activities || activities.length === 0 ? false : false; // Placeholder logic

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Recent Campus Activity</h3>
                <span className="px-2 py-0.5 bg-blue-50 text-[10px] text-blue-600 rounded font-bold uppercase">Live Feed</span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50">
                            <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Entity</th>
                            <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Activity</th>
                            <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {isLoading ? (
                            <tr><td colSpan="4" className="text-center py-10"><Clock className="animate-spin mx-auto text-slate-300" /></td></tr>
                        ) : activities.length === 0 ? (
                            <tr><td colSpan="4" className="text-center py-10 italic text-slate-400 text-sm">No recent activity found.</td></tr>
                        ) : activities.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                            <User size={16} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-800">{item.entity}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-slate-500 font-medium">{item.activity}</td>
                                <td className="px-6 py-4 text-right">
                                    <span className={`px-2 py-0.5 text-[9px] font-black rounded uppercase tracking-tighter ${statusStyles[item.status]}`}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
