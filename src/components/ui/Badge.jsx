import React from 'react';

export const Badge = ({ children, variant = 'neutral', className = '' }) => {
    const variants = {
        success: "bg-green-100 text-green-700 border-green-200",
        error: "bg-red-100 text-red-700 border-red-200",
        warning: "bg-amber-100 text-amber-700 border-amber-200",
        neutral: "bg-slate-100 text-slate-700 border-slate-200",
        primary: "bg-blue-100 text-blue-700 border-blue-200"
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
};
