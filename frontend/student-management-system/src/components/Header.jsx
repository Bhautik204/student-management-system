import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

export default function Header({ onMenuToggle }) {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [showUserMenu, setShowUserMenu] = useState(false);

    const { user, logout } = useAuth();
    const userRole = user?.role || 'Admin';

    const handleSearch = (e) => {
        const query = e.target.value;
        const p = new URLSearchParams(searchParams);
        if (query) p.set('q', query);
        else p.delete('q');
        setSearchParams(p);
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1">
                {/* Mobile menu button */}
                <button
                    className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    onClick={onMenuToggle}
                >
                    <span className="material-symbols-outlined">menu</span>
                </button>

                {/* Search Bar */}
                <div className="relative w-full max-w-md hidden sm:block group">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                        search
                    </span>
                    <input
                        className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400"
                        placeholder="Search for courses, students, or grades..."
                        type="text"
                        value={searchParams.get('q') || ''}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Actions */}
                <div className="flex items-center gap-2 pr-4 border-r border-slate-200">
                    <button className="relative p-2 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition-all group">
                        <span className="material-symbols-outlined text-[24px]">notifications</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                    </button>
                    <button className="p-2 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition-all">
                        <span className="material-symbols-outlined text-[24px]">help</span>
                    </button>
                </div>

                {/* User Profile */}
                <div className="relative">
                    <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className={`flex items-center gap-3 p-1.5 rounded-xl transition-all border ${showUserMenu ? 'bg-slate-50 border-slate-200' : 'border-transparent hover:bg-slate-50'
                            }`}
                    >
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            {userRole.substring(0, 1)}
                        </div>
                        <div className="hidden lg:block text-left mr-2">
                            <p className="text-xs font-bold text-slate-900 leading-none mb-1">
                                {userRole} Portal
                            </p>
                            <p className="text-[10px] font-medium text-slate-500 leading-none">Status: Active</p>
                        </div>
                        <span className={`material-symbols-outlined text-[18px] text-slate-400 transition-transform duration-200 ${showUserMenu ? 'rotate-180' : ''
                            }`}>
                            expand_more
                        </span>
                    </button>

                    {showUserMenu && (
                        <div className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 py-2.5 z-50 animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-4 py-3 border-b border-slate-100 mb-2">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Signed in as</p>
                                <p className="text-sm font-bold text-slate-900 truncate">{userRole} User</p>
                            </div>

                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined text-[20px] text-slate-400">person</span>
                                My Profile
                            </button>
                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                                <span className="material-symbols-outlined text-[20px] text-slate-400">settings</span>
                                Settings
                            </button>

                            <div className="mt-2 pt-2 border-t border-slate-100">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">logout</span>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
