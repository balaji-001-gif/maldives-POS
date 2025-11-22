import React from 'react';
import { Users } from 'lucide-react';

export const Table = ({ table, onClick }) => {
    const statusColors = {
        available: 'bg-white border-slate-200 text-slate-900 hover:border-blue-500',
        occupied: 'bg-red-50 border-red-200 text-red-900 hover:border-red-500',
        reserved: 'bg-amber-50 border-amber-200 text-amber-900 hover:border-amber-500',
        billed: 'bg-blue-50 border-blue-200 text-blue-900 hover:border-blue-500'
    };

    return (
        <div
            className={`
        relative rounded-2xl border-2 shadow-sm cursor-pointer transition-all p-4 flex flex-col items-center justify-center gap-2
        ${statusColors[table.status]}
        ${table.shape === 'round' ? 'rounded-full aspect-square' : 'aspect-video'}
      `}
            onClick={() => onClick(table)}
        >
            <span className="font-bold text-xl">{table.name}</span>
            <div className="flex items-center gap-1 text-xs opacity-70">
                <Users size={12} />
                <span>{table.seats}</span>
            </div>
            {table.status !== 'available' && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-current" />
            )}
        </div>
    );
};
