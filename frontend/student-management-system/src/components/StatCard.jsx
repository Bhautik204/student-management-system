export default function StatCard({ icon: Icon, iconBg, iconColor, label, value, badge, badgeType = 'positive' }) {
    const badgeStyles =
        badgeType === 'positive'
            ? 'text-emerald-600 bg-emerald-50'
            : 'text-rose-600 bg-rose-50';

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 ${iconBg} ${iconColor} rounded-lg`}>
                    <Icon size={24} />
                </div>
                <span className={`text-xs font-bold ${badgeStyles} px-2 py-1 rounded-full`}>
                    {badge}
                </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
    );
}
