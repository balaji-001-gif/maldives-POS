import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
    return (
        <div className="flex items-center justify-between p-3 border-b border-slate-100 hover:bg-slate-50 transition-colors">
            <div className="flex-1">
                <h4 className="font-medium text-sm text-slate-900">{item.name}</h4>
                <p className="text-xs text-slate-500">MVR {item.price.toFixed(2)}</p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-100 rounded-lg p-1">
                    <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-slate-600 disabled:opacity-50"
                        disabled={item.quantity <= 1}
                    >
                        <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors text-slate-600"
                    >
                        <Plus size={14} />
                    </button>
                </div>

                <div className="text-right min-w-[60px]">
                    <p className="font-bold text-sm text-slate-900">
                        {(item.price * item.quantity).toFixed(2)}
                    </p>
                </div>

                <button
                    onClick={() => onRemove(item.id)}
                    className="text-slate-400 hover:text-red-500 transition-colors p-1"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
};
