const chartData = [
    { month: 'JAN', bgHeight: '40%', fillHeight: '60%' },
    { month: 'FEB', bgHeight: '50%', fillHeight: '75%' },
    { month: 'MAR', bgHeight: '45%', fillHeight: '65%' },
    { month: 'APR', bgHeight: '70%', fillHeight: '90%' },
    { month: 'MAY', bgHeight: '60%', fillHeight: '80%' },
    { month: 'JUN', bgHeight: '80%', fillHeight: '95%' },
    { month: 'JUL', bgHeight: '90%', fillHeight: '100%' },
];

export default function EnrollmentChart() {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
                Enrollment Growth
            </h3>
            <div className="w-full h-64 flex items-end justify-between gap-4 px-2 pb-8">
                {chartData.map((bar) => (
                    <div
                        key={bar.month}
                        className="w-full bg-slate-100 rounded-t relative group"
                        style={{ height: bar.bgHeight }}
                    >
                        <div
                            className="absolute bottom-0 w-full bg-primary rounded-t transition-all duration-300 group-hover:bg-primary/80"
                            style={{ height: bar.fillHeight }}
                        />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 font-bold">
                            {bar.month}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
