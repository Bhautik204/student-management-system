import { useState } from 'react';
import {
    Shield as ShieldIcon,
    Users,
    CheckCircle,
    Info,
    ChevronRight,
    AlertTriangle,
    Monitor,
    UserCheck,
    Layers,
    Activity,
    Cpu,
    UserPlus,
    Clock,
    MoreVertical
} from 'lucide-react';
import Layout from '../components/Layout';

const ROLES = [
    {
        id: 'admin',
        title: 'Administrator',
        desc: 'Full system access and configurations',
        color: 'slate',
        modules: [
            { name: 'Course Management', status: true },
            { name: 'Financials', status: true },
            { name: 'System Administration', status: true }
        ]
    },
    {
        id: 'faculty',
        title: 'Faculty',
        desc: 'Academic staff and department leads',
        color: 'indigo',
        modules: [
            { name: 'Grading', status: true },
            { name: 'Materials', status: true },
            { name: 'Attendance', status: true }
        ]
    },
    {
        id: 'student',
        title: 'Student',
        desc: 'Standard user level for enrolled learners',
        color: 'emerald',
        modules: [
            { name: 'Self Service', status: true },
            { name: 'Personal Records', status: true },
            { name: 'Course Registration', status: false }
        ]
    }
];

export default function Permissions() {
    const [selectedRole, setSelectedRole] = useState(ROLES[0]);
    const [invites, setInvites] = useState([
        { email: 'm.roberts@univ.edu', date: 'Sent 2 days ago' },
        { email: 'l.tan@univ.edu', date: 'Sent 5 days ago' }
    ]);

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto w-full space-y-10 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">

                {/* Header */}
                <div className="bg-white rounded-[4rem] p-16 border border-slate-100 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 size-96 bg-indigo-50 rounded-full blur-[100px]" />
                    <div className="flex items-center gap-10 relative z-10">
                        <div className="p-10 bg-slate-900 text-white rounded-[3rem] shadow-2xl border-4 border-white">
                            <ShieldIcon size={40} />
                        </div>
                        <div>
                            <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none mb-4">System Settings</h1>
                            <p className="text-xs text-slate-400 font-black uppercase tracking-[0.3em]">Configure Security & Cross-Module Access</p>
                        </div>
                    </div>
                    <div className="flex gap-4 relative z-10">
                        <div className="bg-emerald-50 border border-emerald-100 px-8 py-5 rounded-[2rem] flex items-center gap-4">
                            <div className="size-3 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest leading-none">Status: Encrypted</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                    {/* Sidebar Nav */}
                    <div className="space-y-4">
                        {[
                            { label: 'Security Overview', icon: <ShieldIcon size={18} />, active: true },
                            { label: 'Role Management', icon: <UserCheck size={18} /> },
                            { label: 'Module Permissions', icon: <Layers size={18} /> },
                            { label: 'Audit Trail', icon: <Activity size={18} /> },
                            { label: 'System Logs', icon: <Cpu size={18} /> }
                        ].map((item, i) => (
                            <button key={i} className={`w-full flex items-center gap-5 p-6 rounded-[2rem] transition-all border ${item.active ? 'bg-slate-900 border-slate-900 text-white shadow-2xl shadow-slate-900/20' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-600'}`}>
                                <div className={`${item.active ? 'text-indigo-400' : 'text-slate-200'}`}>{item.icon}</div>
                                <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                                {item.active && <ChevronRight size={14} className="ml-auto opacity-40" />}
                            </button>
                        ))}
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3 space-y-10">
                        <div className="bg-white rounded-[4rem] border border-slate-100 shadow-xl overflow-hidden">
                            <div className="p-12 border-b border-slate-50 flex items-center justify-between">
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">System Permissions</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Manage User Levels & Rights</p>
                                </div>
                                <button className="px-8 py-4 bg-slate-50 text-[10px] font-black text-slate-600 uppercase tracking-widest rounded-2xl border border-slate-100 hover:bg-slate-100 transition-all">Export Matrix</button>
                            </div>

                            <div className="p-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {ROLES.map(role => (
                                    <div
                                        key={role.id}
                                        onClick={() => setSelectedRole(role)}
                                        className={`p-10 rounded-[3rem] border-2 transition-all cursor-pointer group flex flex-col h-full ${selectedRole.id === role.id ? `border-indigo-600 ring-8 ring-indigo-50 shadow-2xl shadow-indigo-600/10` : 'border-slate-50 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 hover:border-slate-200 shadow-sm'}`}
                                    >
                                        <div className={`size-14 rounded-2xl flex items-center justify-center mb-8 border-4 border-white shadow-lg ${selectedRole.id === role.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                            <UserCheck size={24} />
                                        </div>
                                        <h4 className="text-xl font-black text-slate-900 tracking-tight mb-3">{role.title}</h4>
                                        <p className="text-[11px] font-medium text-slate-500 leading-relaxed mb-10">{role.desc}</p>

                                        <div className="mt-auto space-y-3">
                                            {role.modules.map((m, i) => (
                                                <div key={i} className="flex items-center justify-between bg-slate-50/50 p-3 rounded-xl">
                                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{m.name}</span>
                                                    <div className={`size-2 rounded-full ${m.status ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="m-12 p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
                                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent" />
                                <div className="flex items-center gap-8 relative z-10">
                                    <div className="size-20 rounded-[2rem] bg-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-600/20">
                                        <UserPlus size={32} />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black tracking-tight leading-none">Invite New Staff</h3>
                                        <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Provision Access Link via Email</p>
                                    </div>
                                </div>
                                <div className="flex w-full md:w-auto gap-4 relative z-10">
                                    <input placeholder="faculty.name@univ.edu" className="bg-white/10 border-none rounded-2xl px-6 py-5 text-xs font-bold text-white outline-none w-full md:w-80 focus:ring-4 ring-indigo-600/50 transition-all placeholder:text-white/20" />
                                    <button className="px-10 py-5 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-slate-50 transition-all">Send</button>
                                </div>
                            </div>
                        </div>

                        {/* Audit Log Mock */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl space-y-8">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
                                    <Clock size={14} /> Pending Invites
                                </h4>
                                <div className="space-y-4">
                                    {invites.map((invite, i) => (
                                        <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-600 transition-all">
                                            <div>
                                                <p className="text-xs font-black text-slate-900 tracking-tight">{invite.email}</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{invite.date}</p>
                                            </div>
                                            <button className="text-slate-300 hover:text-rose-500 transition-colors"><MoreVertical size={18} /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-indigo-600 rounded-[3rem] p-10 text-white relative overflow-hidden group">
                                <Activity size={100} className="absolute -bottom-10 -right-10 text-white/5 group-hover:scale-125 transition-transform duration-700" />
                                <h4 className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-6">Security Intelligence</h4>
                                <p className="text-4xl font-black tracking-tighter leading-tight mb-8">99.8% Access Compliance</p>
                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-100 hover:text-white transition-all">
                                    View Full Audit Log <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
