import { useAuth } from '../context/AuthProvider';
import { Bell, Search, LogOut, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * TopNavBar — EduCore Design System
 * Sticky top navigation bar per the EduCore Design System spec:
 *   - Background: Deep Navy (#1A237E)
 *   - Always visible, above all content
 *   - Search bar, notification bell, user avatar, logout
 */
export default function TopNavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
        : (user?.role?.[0] || 'U');

    const roleLabel = user?.role || 'User';

    return (
        <header className="sticky top-0 z-40 w-full bg-[#1A237E] border-b border-white/10 shadow-lg shadow-[#1A237E]/30">
            <div className="flex items-center h-16 px-6 gap-4">
                {/* Brand */}
                <div className="flex items-center gap-2.5 shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 rounded-[4px] bg-[#2979FF]">
                        <GraduationCap size={16} className="text-white" />
                    </div>
                    <span className="text-white font-semibold text-sm tracking-tight hidden sm:block">EduCore</span>
                    <span className="hidden md:block text-white/30 text-sm">|</span>
                    <span className="hidden md:block text-white/50 text-xs font-medium uppercase tracking-wider">{roleLabel} Portal</span>
                </div>

                {/* Search */}
                <div className="flex-1 max-w-md mx-auto hidden md:block">
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search courses, students, faculty…"
                            className="w-full h-9 pl-9 pr-4 bg-white/10 border border-white/10 rounded-[4px] text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#2979FF]/60 focus:border-[#2979FF]/60 transition-all"
                        />
                    </div>
                </div>

                {/* Right actions */}
                <div className="ml-auto flex items-center gap-3">
                    {/* Notification Bell */}
                    <button
                        id="topnav-notifications"
                        className="relative w-9 h-9 flex items-center justify-center rounded-[4px] bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white transition-all"
                        aria-label="Notifications"
                    >
                        <Bell size={16} />
                        {/* Unread dot */}
                        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#2979FF]" />
                    </button>

                    {/* User Avatar */}
                    <div className="flex items-center gap-2.5 pl-3 border-l border-white/10">
                        <div className="w-8 h-8 rounded-[4px] bg-[#2979FF] flex items-center justify-center text-white text-xs font-semibold select-none">
                            {initials}
                        </div>
                        <div className="hidden lg:block">
                            <p className="text-white text-xs font-semibold leading-none">{user?.name || roleLabel}</p>
                            <p className="text-white/40 text-[10px] leading-none mt-0.5 uppercase tracking-wider">{roleLabel}</p>
                        </div>
                    </div>

                    {/* Logout */}
                    <button
                        id="topnav-logout"
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 h-9 px-3 rounded-[4px] bg-white/5 border border-white/10 text-white/60 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/30 transition-all text-xs font-medium"
                        title="Sign Out"
                    >
                        <LogOut size={14} />
                        <span className="hidden sm:block">Sign out</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
