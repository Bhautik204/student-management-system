const departments = [
    { name: 'Engineering', percentage: '45%', color: 'bg-primary' },
    { name: 'Business', percentage: '30%', color: 'bg-emerald-500' },
    { name: 'Other', percentage: '25%', color: 'bg-slate-300' },
];

export default function DepartmentDistribution() {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
                Departmental Distribution
            </h3>

            {/* Donut Chart */}
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    {/* Background circle */}
                    <circle
                        className="text-slate-100"
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="20"
                    />
                    {/* Engineering - 45% */}
                    <circle
                        className="text-primary"
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeDasharray="251.2"
                        strokeDashoffset="62.8"
                        strokeWidth="20"
                    />
                    {/* Business - 30% */}
                    <circle
                        className="text-emerald-500"
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeDasharray="251.2"
                        strokeDashoffset="188.4"
                        strokeWidth="20"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-slate-900">12k+</span>
                    <span className="text-[10px] text-slate-500 font-medium">Students</span>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-8 space-y-3">
                {departments.map((dept) => (
                    <div key={dept.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${dept.color}`} />
                            <span className="text-xs font-medium text-slate-600">
                                {dept.name}
                            </span>
                        </div>
                        <span className="text-xs font-bold text-slate-900">
                            {dept.percentage}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
