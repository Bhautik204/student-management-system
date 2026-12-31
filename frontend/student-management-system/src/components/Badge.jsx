import React from 'react';

const statusConfigs = {
    Active: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-100',
        dot: 'bg-emerald-500'
    },
    'On-Leave': {
        bg: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-100',
        dot: 'bg-amber-500'
    },
    Graduated: {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        border: 'border-blue-100',
        dot: 'bg-blue-500'
    },
    Default: {
        bg: 'bg-slate-50',
        text: 'text-slate-600',
        border: 'border-slate-200',
        dot: 'bg-slate-400'
    }
};

export default function Badge({ status = 'Active', className = '' }) {
    const config = statusConfigs[status] || statusConfigs.Default;

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${config.bg} ${config.text} ${config.border} ${className} transition-standard hover:scale-105`}>
            <span className={`size-1.5 rounded-full ${config.dot} animate-pulse`} />
            {status}
        </span>
    );
}
