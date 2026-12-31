import { MoreHorizontal, User, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSE_STATUS } from '../data/mockCourses';

/**
 * CourseCardGrid — card component for the Grid View.
 * Matches the design from course-catalog-grid-view.html (Stitch screen).
 */
export default function CourseCardGrid({ course }) {
    const navigate = useNavigate();
    const status = COURSE_STATUS[course.status];
    const enrollPct = Math.round((course.enrolled / course.capacity) * 100);

    return (
        <div
            onClick={() => navigate(`/courses/${course.id}`)}
            className="flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 group cursor-pointer hover:border-primary/50"
        >
            {/* ── Banner ── */}
            <div className={`relative h-44 w-full bg-gradient-to-br ${course.bannerGradient}`}>
                {/* Course ID badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-primary">
                    {course.id}
                </div>
                {/* Status badge */}
                <div className="absolute top-3 left-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${status.classes}`}>
                        {status.label}
                    </span>
                </div>
                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ExternalLink size={24} className="text-white drop-shadow-md" />
                </div>
            </div>

            {/* ── Body ── */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-slate-900 font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                    {course.title}
                </h3>
                <p className="text-slate-500 text-sm mt-1 flex items-center gap-1.5 line-clamp-1">
                    <User size={14} className="shrink-0" />
                    {course.instructor}
                </p>

                {/* ── Enrollment progress ── */}
                <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-[11px] text-slate-400 uppercase font-bold tracking-widest">
                            Enrollment
                        </span>
                        <span className="text-sm font-semibold text-slate-700 mt-0.5">
                            {course.enrolled} / {course.capacity}
                            <span className="text-xs text-slate-400 font-normal ml-1">students</span>
                        </span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] text-slate-400 font-medium">{enrollPct}%</span>
                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="bg-primary h-full rounded-full transition-all"
                                style={{ width: `${enrollPct}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* ── Credits badge ── */}
                <div className="mt-3">
                    <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider">
                        {course.credits} Credits
                    </span>
                </div>

                {/* ── Actions ── */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex gap-2">
                    <button
                        onClick={(e) => { e.stopPropagation(); navigate(`/courses/${course.id}`); }}
                        className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors"
                    >
                        Details
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); }}
                        className="px-3 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                        <MoreHorizontal size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
