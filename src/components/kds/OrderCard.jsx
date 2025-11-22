import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const OrderCard = ({ order, onComplete }) => {
    const timeElapsed = formatDistanceToNow(new Date(order.timestamp), { addSuffix: true });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-lg text-slate-900">Order #{order.id}</h3>
                    <div className="flex items-center text-xs text-slate-500 mt-1">
                        <Clock size={12} className="mr-1" /> {timeElapsed}
                    </div>
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">
                    {order.paymentMethod}
                </span>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
                <ul className="space-y-3">
                    {order.items.map((item, index) => (
                        <li key={index} className="flex justify-between items-start">
                            <div className="flex items-start gap-2">
                                <span className="font-bold text-slate-900 w-6">{item.quantity}x</span>
                                <span className="text-slate-700">{item.name}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50">
                <button
                    onClick={() => onComplete(order.id)}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                    <CheckCircle size={18} /> Mark Ready
                </button>
            </div>
        </div>
    );
};
