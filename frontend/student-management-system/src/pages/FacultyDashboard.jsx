import { useState, useEffect } from 'react';
import {
    Users, BookOpen, Save, Download,
    Search, Filter, Loader2, AlertCircle,
    CheckCircle2, Star, TrendingUp, Calendar,
    GraduationCap, ClipboardCheck
} from 'lucide-react';
import Layout from '../components/Layout';
import { getAllEnrollments, updateGrade } from '../api/enrollmentService';
import { getAllCourses } from '../api/courseService';

export default function FacultyDashboard() {
    const [enrollments, setEnrollments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCourse, setSelectedCourse] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const [gradeUpdates, setGradeUpdates] = useState({});
    const [saving, setSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const fetchFacultyData = async () => {
            try {
                setLoading(true);
                const [enrollmentData, courseData] = await Promise.all([
                    getAllEnrollments(),
                    getAllCourses()
                ]);

                setEnrollments(enrollmentData);
                setCourses(courseData);

                if (courseData.length > 0) {
                    setSelectedCourse(courseData[0].id.toString());
                }
            } catch (err) {
                setError(err.friendlyMessage || "Failed to sync faculty portal with backend.");
            } finally {
                setLoading(false);
            }
        };

        fetchFacultyData();
    }, []);

    const handleGradeChange = (enrollmentId, newGrade) => {
        setGradeUpdates(prev => ({ ...prev, [enrollmentId]: newGrade }));
    };

    const handleBatchSave = async () => {
        if (Object.keys(gradeUpdates).length === 0) return;

        try {
            setSaving(true);
            const updatePromises = Object.entries(gradeUpdates).map(([id, grade]) =>
                updateGrade(id, grade)
            );

            await Promise.all(updatePromises);
            const newEnrollments = await getAllEnrollments();
            setEnrollments(newEnrollments);
            setGradeUpdates({});
            setSuccessMessage('Grades synchronized successfully.');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            alert("Error: " + (err?.friendlyMessage || "Batch save failed."));
        } finally {
            setSaving(false);
        }
    };

    const filteredEnrollments = enrollments.filter(e => {
        if (selectedCourse !== 'all' && e.course.id.toString() !== selectedCourse) return false;
        if (statusFilter === 'ungraded' && (e.grade === 'N/A' || e.grade === 'PENDING')) return true;
        if (statusFilter === 'ungraded' && !(e.grade === 'N/A' || e.grade === 'PENDING')) return false;
        if (statusFilter === 'graded' && (e.grade === 'N/A' || e.grade === 'PENDING')) return false;
        return true;
    });

    if (loading) {
        return (
            <Layout fullHeight>
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <Loader2 size={36} className="animate-spin text-[#2979FF] opacity-60" />
                    <p className="text-sm font-medium text-slate-400">Loading Grade Portal…</p>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout>
                <div className="max-w-2xl mx-auto mt-20 p-10 bg-white rounded-lg border border-rose-100 text-center shadow-xl">
                    <div className="p-4 bg-rose-50 rounded-[4px] text-rose-500 mb-4 inline-block"><AlertCircle size={32} /></div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-2">Connection Failed</h2>
                    <p className="text-sm text-slate-500 mb-8">{error}</p>
                    <button onClick={() => window.location.reload()} className="px-8 py-3 bg-[#1A237E] text-white rounded-[4px] text-sm font-semibold hover:bg-[#121858] transition-all">Retry</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="max-w-[1400px] mx-auto space-y-6 animate-in fade-in duration-700 pb-10">
                {/* Page Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#1A237E] text-white rounded-[4px] shadow-md">
                            <ClipboardCheck size={22} />
                        </div>
                        <div>
                            <h1 className="text-xl font-semibold text-slate-900">Grade Entry Portal</h1>
                            <p className="text-xs text-slate-400 font-medium mt-0.5">Faculty · Fall 2024 Academic Session</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="px-4 h-9 bg-white border border-slate-200 text-slate-600 rounded-[4px] text-sm font-medium hover:bg-slate-50 transition-all flex items-center gap-2">
                            <Download size={15} /> Export CSV
                        </button>
                        <button
                            onClick={handleBatchSave}
                            disabled={saving || Object.keys(gradeUpdates).length === 0}
                            className="px-5 h-9 bg-[#2979FF] text-white rounded-[4px] text-sm font-medium hover:bg-[#1565C0] transition-all flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                            Save Grades ({Object.keys(gradeUpdates).length})
                        </button>
                    </div>
                </div>

                {successMessage && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-6 py-3 rounded-[4px] text-sm font-medium flex items-center gap-2 animate-in fade-in">
                        <CheckCircle2 size={15} /> {successMessage}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Content Area */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Filters Bar */}
                        <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-end">
                            <div className="flex-1 w-full space-y-1.5">
                                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider ml-0.5">Filter by Course</label>
                                <div className="relative">
                                    <select
                                        value={selectedCourse}
                                        onChange={(e) => setSelectedCourse(e.target.value)}
                                        className="w-full h-10 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-[4px] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-[#2979FF]/30 focus:border-[#2979FF] transition-all appearance-none cursor-pointer outline-none"
                                    >
                                        <option value="all">All Courses</option>
                                        {courses.map(c => (
                                            <option key={c.id} value={c.id.toString()}>{c.courseCode} — {c.title}</option>
                                        ))}
                                    </select>
                                    <Filter size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>

                            <div className="w-full md:w-56 space-y-1.5">
                                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider ml-0.5">Grade Status</label>
                                <div className="relative">
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="w-full h-10 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-[4px] text-sm font-medium text-slate-900 focus:ring-2 focus:ring-[#2979FF]/30 focus:border-[#2979FF] transition-all appearance-none cursor-pointer outline-none"
                                    >
                                        <option value="all">All Students</option>
                                        <option value="ungraded">Pending Grades</option>
                                        <option value="graded">Graded</option>
                                    </select>
                                    <Search size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Grading Table — High Density EduCore Standard */}
                        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[700px] text-left">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-slate-200">
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">#</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Student</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-center">Course</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Grade</th>
                                            <th className="py-3 px-5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredEnrollments.map((enr) => {
                                            const currentGrade = gradeUpdates[enr.id] !== undefined ? gradeUpdates[enr.id] : enr.grade;
                                            const isPending = enr.grade === 'N/A' || enr.grade === 'PENDING';
                                            const isDirty = gradeUpdates[enr.id] !== undefined;

                                            return (
                                                <tr key={enr.id} className="group/row border-t border-gray-100 hover:bg-slate-50 transition-colors">
                                                    <td className="py-3 px-5">
                                                        <span className="text-[11px] font-medium text-slate-300 tabular-nums">#{enr.id}</span>
                                                    </td>
                                                    <td className="py-3 px-5">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 shrink-0 rounded-[4px] bg-[#1A237E]/10 text-[#1A237E] flex items-center justify-center font-semibold text-sm">
                                                                {enr.student?.name?.substring(0, 1) || 'S'}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-semibold text-slate-900">{enr.student?.name}</p>
                                                                <p className="text-[11px] text-slate-400">{enr.student?.department || 'Information Systems'}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-3 px-5 text-center">
                                                        <span className="px-2.5 py-1 bg-slate-100 rounded-[4px] text-[11px] font-medium text-slate-600">{enr.course?.courseCode}</span>
                                                    </td>
                                                    <td className="py-3 px-5">
                                                        <select
                                                            value={currentGrade === 'N/A' || currentGrade === 'PENDING' ? '' : currentGrade}
                                                            onChange={(e) => handleGradeChange(enr.id, e.target.value)}
                                                            className={`h-9 pl-3 pr-8 border rounded-[4px] text-sm font-medium focus:ring-2 focus:ring-[#2979FF]/30 focus:border-[#2979FF] transition-all appearance-none outline-none cursor-pointer ${isDirty ? 'bg-blue-50 border-[#2979FF] text-[#1A237E]' :
                                                                    isPending ? 'bg-amber-50 border-amber-300 text-amber-700' :
                                                                        'bg-white border-slate-200 text-slate-900'
                                                                }`}
                                                        >
                                                            <option disabled value="">— Grade —</option>
                                                            {['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'D', 'F', 'W'].map(g => (
                                                                <option key={g} value={g}>{g}</option>
                                                            ))}
                                                        </select>
                                                    </td>
                                                    <td className="py-3 px-5 text-right">
                                                        <button
                                                            onClick={() => handleGradeChange(enr.id, currentGrade)}
                                                            className="opacity-0 group-hover/row:opacity-100 transition-opacity px-3 h-8 bg-[#2979FF] text-white rounded-[4px] text-xs font-medium hover:bg-[#1565C0]"
                                                        >
                                                            Apply
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}

                                        {filteredEnrollments.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="py-20 text-center">
                                                    <Users size={40} className="mx-auto mb-3 text-slate-200" />
                                                    <p className="text-sm font-medium text-slate-400">No students found</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Stats & Sidebar info */}
                    <div className="lg:col-span-4 space-y-10">
                        {/* Analytics Card */}
                        <div className="bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl shadow-slate-900/40 relative overflow-hidden group">
                            <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-all" />
                            <div className="relative z-10 space-y-8">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">Cohort Distribution</h3>
                                    <Star size={18} className="text-amber-400 fill-amber-400 animate-pulse" />
                                </div>
                                <div className="space-y-6">
                                    {[
                                        { label: 'Excellence (A Range)', percent: 38, color: 'bg-indigo-500' },
                                        { label: 'Standard (B Range)', percent: 45, color: 'bg-indigo-400' },
                                        { label: 'Foundational (C Range)', percent: 12, color: 'bg-indigo-600' },
                                        { label: 'Remediation (D/F)', percent: 5, color: 'bg-rose-500' },
                                    ].map(item => (
                                        <div key={item.label} className="space-y-3">
                                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                <span>{item.label}</span>
                                                <span className="text-white">{item.percent}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
                                                <div className={`h-full ${item.color} rounded-full transition-all duration-1000 shadow-sm`} style={{ width: `${item.percent}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Tip & Deadline Section */}
                        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl shadow-indigo-600/5 space-y-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-indigo-600">
                                    <div className="p-2 bg-indigo-50 rounded-xl"><Calendar size={20} /></div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest">Protocol Notice</h4>
                                </div>
                                <p className="text-sm text-slate-500 font-bold italic leading-relaxed">
                                    "Nodes finalized after the synchronization deadline will require manual override from the Department Oversight board. Ensure all entries are solidified before Dec 15th."
                                </p>
                            </div>

                            <div className="space-y-6 pt-10 border-t border-slate-50">
                                <div className="p-6 bg-slate-50 rounded-[2rem] border border-white shadow-inner">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Registry Deadline</p>
                                    <p className="text-xl font-black text-slate-900 tracking-tight">December 15, 2026</p>
                                </div>
                                <div className="p-6 bg-indigo-600 rounded-[2rem] text-white shadow-xl shadow-indigo-600/20">
                                    <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-2">Professor Office</p>
                                    <p className="text-xl font-black tracking-tight">Central Hall, R-404</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
