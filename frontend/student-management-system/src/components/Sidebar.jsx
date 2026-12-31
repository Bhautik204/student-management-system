import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

const mainNavItems = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: 'dashboard', path: '/admin/dashboard', roles: ['Admin'] },
    { id: 'student-dashboard', label: 'My Portal', icon: 'auto_awesome_mosaic', path: '/student/dashboard', roles: ['Student'] },
    { id: 'student-schedule', label: 'My Schedule', icon: 'calendar_month', path: '/student/schedule', roles: ['Student'] },
    { id: 'student-assignments', label: 'Assignments', icon: 'task', path: '/student/assignments', roles: ['Student'] },
    { id: 'student-transcript', label: 'Transcript', icon: 'workspace_premium', path: '/student/transcript', roles: ['Student'] },
    { id: 'student-analytics', label: 'Analytics', icon: 'bar_chart', path: '/student/analytics', roles: ['Student'] },
    { id: 'faculty-dashboard', label: 'Grade Entry', icon: 'grade', path: '/faculty/dashboard', roles: ['Faculty'] },
    { id: 'students', label: 'Students', icon: 'group', path: '/students', roles: ['Admin'] },
    { id: 'faculty-dir', label: 'Faculty', icon: 'record_voice_over', path: '/faculty/list', roles: ['Admin', 'Student', 'Faculty'] },
    { id: 'courses', label: 'Course Catalog', icon: 'book', path: '/courses', roles: ['Admin', 'Student', 'Faculty'] },
    { id: 'student-enrollment', label: 'Enroll In Courses', icon: 'add_task', path: '/student/enrollment', roles: ['Student'] },
    { id: 'admin-enrollment', label: 'Enrollments', icon: 'how_to_reg', path: '/enrollment', roles: ['Admin'] },
    { id: 'permissions', label: 'Permissions', icon: 'lock_person', path: '/admin/permissions', roles: ['Admin'] },
];


export default function Sidebar({ isOpen, onClose }) {
    const { user } = useAuth();
    const userRole = user?.role || 'Admin';

    // Filter items based on user role
    const filteredNavItems = mainNavItems.filter(item =>
        !item.roles || item.roles.includes(userRole)
    );

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-60 shrink-0 transform bg-[#1A237E] transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
        >
            <div className="flex flex-col h-full">
                {/* Brand Logo */}
                <div className="flex h-20 items-center px-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                            <span className="material-symbols-outlined text-white text-[28px]">school</span>
                        </div>
                        <div>
                            <span className="text-xl font-bold tracking-tight text-white block">EduCore</span>
                            <span className="text-[10px] font-medium text-white/50 uppercase tracking-widest leading-none">Enterprise</span>
                        </div>
                    </div>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
                    {filteredNavItems.map((item) => (
                        <NavLink
                            key={item.id}
                            to={item.path}
                            onClick={onClose}
                            className={({ isActive }) => `
                                flex items-center gap-4 px-4 py-3 rounded-[4px] transition-all duration-200 group
                                ${isActive
                                    ? 'bg-[#2979FF] text-white shadow-lg shadow-blue-900/40 font-bold'
                                    : 'text-white/80 hover:text-white hover:bg-white/10'
                                }
                            `}
                        >
                            <span className="material-symbols-outlined text-[24px]">
                                {item.icon}
                            </span>
                            <span className="text-sm">{item.label}</span>

                            {/* Hover Indicator */}
                            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                            </div>
                        </NavLink>
                    ))}

                    <div className="my-6 px-4">
                        <div className="h-px bg-white/10"></div>
                        <p className="mt-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">Support & Settings</p>
                    </div>

                    <NavLink
                        to="/settings"
                        className="flex items-center gap-4 px-4 py-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                    >
                        <span className="material-symbols-outlined text-[24px]">settings</span>
                        <span className="text-sm">Account Settings</span>
                    </NavLink>
                </nav>

                {/* User Section at Bottom */}
                <div className="p-4 bg-black/20 border-t border-white/5">
                    <div className="flex items-center gap-3 p-2 rounded-xl border border-transparent hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                            {userRole.substring(0, 1)}
                        </div>
                        <div className="flex flex-col min-w-0">
                            <p className="text-sm font-bold text-white truncate">{userRole || 'User'}</p>
                            <p className="text-[10px] text-white/40 font-medium truncate uppercase tracking-tighter">Verified Portal</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
