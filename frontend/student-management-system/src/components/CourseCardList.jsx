import { MoreVertical, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COURSE_STATUS } from '../data/mockCourses';

/**
 * CourseCardList — table row component for the List View.
 */
export default function CourseCardList({ course, isSelected, onCheck }) {
    const navigate = useNavigate();
    const status = COURSE_STATUS[course.status];

    return (
        <tr
            onClick={() => navigate(`/courses/${course.id}`)}
            className={`transition-colors cursor-pointer group ${isSelected ? 'bg-primary/5' : 'hover:bg-slate-50'
                }`}
        >
            {/* ── Checkbox ── */}
            <td className="py-4 pl-6 pr-2">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => { e.stopPropagation(); onCheck?.(course.id); }}
                    onClick={(e) => e.stopPropagation()}
                    className="rounded border-slate-300 text-primary focus:ring-primary accent-primary"
                />
            </td>

            {/* ── Course ID ── */}
            <td className="py-4 px-4 font-mono text-sm text-slate-600">
                {course.id}
            </td>

            {/* ── Title + subtitle ── */}
            <td className="py-4 px-4">
                <div className="font-semibold text-slate-900 group-hover:text-primary transition-colors flex items-center gap-2">
                    {course.title}
                    <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 text-primary transition-opacity" />
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{course.subtitle}</div>
            </td>

            {/* ── Department ── */}
            <td className="py-4 px-4 text-sm text-slate-600">{course.department}</td>

            {/* ── Instructor ── */}
            <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center text-primary text-[10px] font-bold shrink-0">
                        {course.instructorInitials}
                    </div>
                    <span className="text-sm text-slate-700">{course.instructor}</span>
                </div>
            </td>

            {/* ── Credits ── */}
            <td className="py-4 px-4 text-sm font-semibold text-slate-700">
                {course.credits.toFixed(1)}
            </td>

            {/* ── Status ── */}
            <td className="py-4 px-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${status.classes}`}>
                    {status.label}
                </span>
            </td>

            {/* ── Actions ── */}
            <td className="py-4 px-6 text-right">
                <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 text-slate-400 hover:text-primary transition-colors rounded-lg hover:bg-slate-100"
                >
                    <MoreVertical size={18} />
                </button>
            </td>
        </tr>
    );
}
