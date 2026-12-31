import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { getCourseById } from '../api/courseService';

export default function CourseDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('syllabus');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                setLoading(true);
                const data = await getCourseById(id);
                setCourse(data);
            } catch (err) {
                console.error("Error fetching course:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id]);

    if (loading) {
        return (
            <Layout fullHeight>
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-pulse">Loading Course Details...</p>
                </div>
            </Layout>
        );
    }

    if (!course) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center py-24 text-center">
                    <span className="material-symbols-outlined text-[64px] text-slate-200 mb-4">error</span>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Resource Not Found</h2>
                    <p className="text-slate-500 mt-2 font-medium">The course record you are looking for does not exist or has been archived.</p>
                    <button
                        onClick={() => navigate('/courses')}
                        className="mt-8 px-8 py-3 bg-primary text-white rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
                    >
                        Return to Catalog
                    </button>
                </div>
            </Layout>
        );
    }

    const { enrolled = 0, capacity = 100 } = course;
    const enrollPct = Math.round((enrolled / capacity) * 100);

    return (
        <Layout>
            <div className="max-w-6xl mx-auto flex flex-col gap-8 animate-in fade-in duration-700">
                {/* Back Link */}
                <button
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-2 text-slate-400 hover:text-primary transition-all font-bold text-xs uppercase tracking-widest"
                >
                    <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    Back to Curriculum
                </button>

                {/* Course Header */}
                <div className="flex flex-col md:flex-row justify-between gap-8">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">
                                {course.courseCode}
                            </span>
                            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                                {course.department}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                            {course.title}
                        </h1>
                        <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl">
                            {course.subtitle || course.description?.substring(0, 150) + "..."}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 mt-2">
                            <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                                <span className="material-symbols-outlined text-primary">credit_score</span>
                                {course.credits?.toFixed(1)} Credits
                            </div>
                            <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                                <span className="material-symbols-outlined text-primary">schedule</span>
                                {course.schedule || "TBA"}
                            </div>
                            <div className="flex items-center gap-2 text-slate-600 font-bold text-sm">
                                <span className="material-symbols-outlined text-primary">location_on</span>
                                {course.location || "Online / Hybrid"}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end justify-center">
                        <button className="flex items-center justify-center gap-3 h-14 px-10 bg-primary text-white text-sm font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 uppercase tracking-widest">
                            <span className="material-symbols-outlined">add_circle</span>
                            Register Course
                        </button>
                        <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <span className="inline-block size-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            Enrollment Open until Dec 15
                        </p>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="border-b border-slate-200 mt-4 h-14 overflow-x-auto flex items-center">
                    <div className="flex gap-10 min-w-max h-full">
                        {[
                            { id: 'overview', label: 'Overview', icon: 'info' },
                            { id: 'syllabus', label: 'Syllabus', icon: 'menu_book' },
                            { id: 'schedule', label: 'Schedule', icon: 'event' },
                            { id: 'resources', label: 'Resources', icon: 'folder_open' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 border-b-2 h-full px-2 transition-all group ${activeTab === tab.id
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                <span className={`material-symbols-outlined text-[20px] ${activeTab === tab.id ? 'font-fill' : ''}`}>{tab.icon}</span>
                                <span className="text-xs font-black uppercase tracking-widest">{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Page Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Syllabus Content */}
                    <div className="lg:col-span-8 flex flex-col gap-10">
                        {/* Course Objectives */}
                        <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-8 flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-xl">target</span>
                                Learning Objectives
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {(course.objectives || [
                                    "Master core theoretical frameworks",
                                    "Develop critical analytical skills",
                                    "Apply concepts to real-world scenarios",
                                    "Communicate complex ideas effectively"
                                ]).map((obj, i) => (
                                    <div key={i} className="flex gap-4 items-start p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
                                        <span className="material-symbols-outlined text-emerald-500 mt-0.5 group-hover:scale-110 transition-transform">check_circle</span>
                                        <span className="text-slate-600 font-medium leading-normal">{obj}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Description Section */}
                        <section className="bg-slate-50/50 rounded-3xl p-8 border border-slate-100 italic">
                            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                <span className="material-symbols-outlined text-purple-600 bg-purple-50 p-2 rounded-xl">description</span>
                                Course Abstract
                            </h3>
                            <p className="text-slate-600 font-medium text-lg leading-relaxed">
                                {course.description || "This course provides an intensive investigation into the subject matter, designed to prepare students for both professional practice and advanced academic studies. Through a combination of lectures, peer-driven workshops, and independent research, students will explore foundational principles and emerging trends in the field."}
                            </p>
                        </section>

                        {/* Grading Breakdown if exists */}
                        {course.gradingBreakdown && (
                            <section className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-8 flex items-center gap-3">
                                    <span className="material-symbols-outlined text-emerald-600 bg-emerald-50 p-2 rounded-xl">pie_chart</span>
                                    Assessment Strategy
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        {Object.entries(course.gradingBreakdown).map(([key, value]) => (
                                            <div key={key}>
                                                <div className="flex justify-between items-end mb-2">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{key.replace('_', ' ')}</span>
                                                    <span className="text-sm font-black text-slate-900">{value}%</span>
                                                </div>
                                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${value}%` }}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-slate-50 rounded-2xl p-6 flex flex-col justify-center border border-slate-100">
                                        <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-blue-600 text-[18px]">info</span>
                                            Filing Policy
                                        </h4>
                                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                            Submissions are due at 11:59 PM on specified dates. Late work is docked 10% per business day and is not accepted after 3 days without prior approval from the Associate Dean.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column: Instructor & Stats */}
                    <div className="lg:col-span-4 flex flex-col gap-10">
                        {/* Instructor Card */}
                        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm sticky top-24">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8">Faculty Lead</h3>
                            <div className="flex flex-col items-center mb-10">
                                <div className="size-24 rounded-full bg-slate-100 flex items-center justify-center mb-4 ring-4 ring-primary/5 text-primary text-2xl font-black">
                                    {course.instructorInitials || "FI"}
                                </div>
                                <h4 className="text-xl font-black text-slate-900">{course.instructorName || "Adjunct Faculty"}</h4>
                                <p className="text-slate-400 font-bold text-xs uppercase tracking-tight mt-1">{course.department}</p>
                            </div>
                            <div className="space-y-6 mb-8">
                                <div className="flex items-center gap-4 group">
                                    <div className="size-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                        <span className="material-symbols-outlined text-[20px]">mail</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Contact</p>
                                        <p className="text-sm font-bold text-slate-700 truncate max-w-[180px]">{(course.instructorName?.toLowerCase().replace(' ', '.') || 'faculty') + '@edu.local'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="size-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                        <span className="material-symbols-outlined text-[20px]">meeting_room</span>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Office Location</p>
                                        <p className="text-sm font-bold text-slate-700">{course.location?.split(',')[0] || "Academic Hall 302"}</p>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full h-12 flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white text-xs font-black rounded-xl transition-all shadow-lg hover:shadow-black/20 uppercase tracking-widest">
                                <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
                                Send Message
                            </button>
                        </div>

                        {/* Enrollment Pulse */}
                        <div className="bg-slate-900 rounded-3xl p-8 text-white">
                            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-6">Unit Capacity</h3>
                            <div className="flex justify-between items-end mb-4">
                                <p className="text-4xl font-black tabular-nums">{enrolled}</p>
                                <p className="text-lg font-bold text-white/40">/ {capacity}</p>
                            </div>
                            <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden mb-6">
                                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${enrollPct}%` }}></div>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-2">
                                    <span className="size-2 bg-emerald-400 rounded-full"></span>
                                    <span className="text-xs font-bold uppercase tracking-wider">Status: Active</span>
                                </div>
                                <span className="text-xs font-black">{enrollPct}% Full</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
