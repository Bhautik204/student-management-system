import { useState, useEffect, useCallback, useMemo } from 'react';
import {
    Users,
    Loader2,
    XCircle,
    Mail,
    Building2,
    User,
    Search,
    ChevronRight,
    Filter,
    Download as DownloadIcon,
    Stars,
    GraduationCap,
    MoreHorizontal,
    Plus,
    Shield
} from 'lucide-react';
import Layout from '../components/Layout';
import { getAllFaculty } from '../api/facultyService';
import { useAuth } from '../context/AuthProvider';

export default function FacultyList() {
    const { user } = useAuth();
    const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

    const [faculty, setFaculty] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [fetchError, setFetchError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Debounce search query
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const fetchFaculty = useCallback(async (search = '') => {
        try {
            setIsLoading(true);
            setFetchError(null);
            const data = await getAllFaculty(search);
            setFaculty(data);
        } catch (err) {
            setFetchError('Failed to synchronize with faculty directory node.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchFaculty(debouncedSearch);
    }, [debouncedSearch, fetchFaculty]);

    // Premium visual helpers
    const gradients = [
        'from-blue-600/20 to-indigo-600/20 text-blue-600 border-blue-100',
        'from-emerald-600/20 to-teal-600/20 text-emerald-600 border-emerald-100',
        'from-purple-600/20 to-violet-600/20 text-purple-600 border-purple-100',
        'from-amber-600/20 to-orange-600/20 text-amber-600 border-amber-100',
        'from-rose-600/20 to-pink-600/20 text-rose-600 border-rose-100',
        'from-cyan-600/20 to-sky-600/20 text-cyan-600 border-cyan-100',
    ];
    const getGradientIndex = (id) => (parseInt(id) || 0) % gradients.length;
    const getInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    return (
        <Layout>
            <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto animate-in fade-in duration-700">

                {/* Page Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-100 pb-10">
                    <div className="flex items-center gap-6">
                        <div className="p-5 bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-[2rem] shadow-2xl shadow-purple-600/20 relative group">
                            <Users size={32} />
                            {isAdmin && (
                                <div className="absolute -top-2 -right-2 bg-amber-400 text-slate-900 p-1.5 rounded-xl animate-bounce shadow-lg">
                                    <Shield size={12} fill="currentColor" />
                                </div>
                            )}
                        </div>
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tighter leading-none mb-2">Faculty Directory</h1>
                            <div className="flex items-center gap-2">
                                <p className="text-sm font-bold text-purple-600 uppercase tracking-wider">{isAdmin ? 'Administrative View' : 'Peer Lookup'}</p>
                                <span className="text-slate-300 font-light">•</span>
                                <p className="text-sm text-slate-400 font-medium">
                                    {isLoading ? 'Searching global directory…' : `${faculty.length} Matching Instructors`}
                                </p>
                            </div>
                        </div>
                    </div>

                    {isAdmin && (
                        <div className="flex gap-3">
                            <button className="h-12 px-8 flex items-center gap-2 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all active:scale-95 shadow-2xl shadow-slate-900/20">
                                <Plus size={16} /> New Faculty
                            </button>
                            <button className="h-12 px-6 flex items-center gap-2 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
                                <DownloadIcon size={18} /> Export Records
                            </button>
                        </div>
                    )}
                </div>

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full max-w-md group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="Find instructors by name…"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium outline-none focus:ring-4 focus:ring-purple-600/5 focus:border-purple-600/30 transition-all shadow-sm"
                        />
                        {isLoading && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                <Loader2 size={16} className="animate-spin text-purple-600" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Content */}
                {isLoading && faculty.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-4">
                        <div className="relative">
                            <Loader2 size={56} className="animate-spin text-purple-600 opacity-20" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="size-3 bg-purple-600 rounded-full animate-bounce" />
                            </div>
                        </div>
                        <p className="text-sm font-black text-slate-400 uppercase tracking-widest animate-pulse">Querying Database Node…</p>
                    </div>
                ) : fetchError ? (
                    <div className="max-w-2xl mx-auto bg-rose-50 border border-rose-100 p-8 rounded-[2.5rem] text-center shadow-xl shadow-rose-500/5">
                        <div className="inline-flex p-4 bg-rose-100 rounded-2xl text-rose-600 mb-4 border-2 border-white shadow-lg"><XCircle size={32} /></div>
                        <h3 className="text-xl font-black text-slate-900 mb-2">Sync Error</h3>
                        <p className="text-rose-600 font-medium mb-8 leading-relaxed">{fetchError}</p>
                        <button
                            onClick={() => fetchFaculty(debouncedSearch)}
                            className="bg-slate-900 text-white px-8 py-3 rounded-xl text-sm font-black hover:bg-slate-800 transition-all"
                        >
                            Retry Sync
                        </button>
                    </div>
                ) : faculty.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-100 shadow-inner">
                        <div className="relative mb-6 inline-block">
                            <Users size={64} className="mx-auto text-slate-200" />
                            <div className="absolute -bottom-2 -right-2 bg-slate-100 p-2 rounded-lg text-slate-400"><Search size={16} /></div>
                        </div>
                        <h3 className="text-xl font-black text-slate-800">No instructors found</h3>
                        <p className="text-sm text-slate-400 mt-2 font-medium max-w-sm mx-auto">'{debouncedSearch}' did not match any faculty names.</p>
                        <button onClick={() => setSearchQuery('')} className="mt-8 text-purple-600 font-bold hover:underline text-sm uppercase tracking-widest">Clear Search</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {faculty.map((member) => (
                            <div
                                key={member.id}
                                className="bg-white rounded-[2.5rem] border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-2xl hover:border-purple-600/30 transition-all duration-500 group relative"
                            >
                                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl text-slate-400 hover:text-purple-600 shadow-sm transition-all">
                                        <MoreHorizontal size={16} />
                                    </button>
                                </div>

                                {/* Banner */}
                                <div className={`h-28 bg-gradient-to-br ${gradients[getGradientIndex(member.id)].split(' ').slice(0, 2).join(' ')} relative opacity-40 group-hover:opacity-60 transition-opacity`} />

                                <div className="px-8 pb-10 -mt-14 relative z-0">
                                    <div className="flex items-end justify-between mb-6">
                                        <div className={`
                                            w-28 h-28 rounded-[2.5rem] border-8 border-white shadow-2xl flex items-center justify-center text-3xl font-black bg-white
                                            ${gradients[getGradientIndex(member.id)].split(' ').slice(2).join(' ')}
                                            group-hover:scale-110 transition-transform duration-500
                                        `}>
                                            {getInitials(member.name)}
                                        </div>
                                        <div className="pb-4">
                                            <div className="flex items-center gap-1.5 text-amber-500 mb-2">
                                                <Stars size={16} className="fill-current" />
                                                <span className="text-sm font-black">4.9/5</span>
                                            </div>
                                            <div className="bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-emerald-100 flex items-center gap-2">
                                                <div className="size-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                                Online
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-purple-600 transition-colors leading-tight">
                                            {member.name}
                                        </h3>
                                        <div className="flex items-center gap-3">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] italic">
                                                ID: FAC-{member.id.toString().padStart(4, '0')}
                                            </p>
                                            <span className="text-slate-200">•</span>
                                            <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase">
                                                <GraduationCap size={12} />
                                                PhD Candidate
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 space-y-5">
                                        <div className="flex items-center gap-5 group/item">
                                            <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover/item:text-purple-600 group-hover/item:bg-purple-50 transition-all border border-slate-100 group-hover/item:border-purple-100">
                                                <Building2 size={18} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">Faculty Unit</p>
                                                <p className="text-sm font-black text-slate-700">{member.department || 'Unassigned Unit'}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-5 group/item">
                                            <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover/item:text-purple-600 group-hover/item:bg-purple-50 transition-all border border-slate-100 group-hover/item:border-purple-100">
                                                <Mail size={18} />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">Academic Email</p>
                                                <p className="text-sm font-black text-slate-700 truncate">{member.email}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full mt-10 py-5 bg-slate-50 hover:bg-slate-900 hover:text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 group/btn border border-slate-100 hover:border-slate-900 shadow-sm active:scale-95">
                                        Connect with Peer
                                        <ChevronRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
