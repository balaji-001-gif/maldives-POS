
import React from 'react';
import { CartItem } from './CartItem';
import { Button } from '../ui/Button';
import { Trash2, CreditCard } from 'lucide-react';

import { calculateTotals, formatCurrency } from '../../utils/tax';

export const Cart = ({ items, onUpdateQuantity, onRemove, onClear, onCheckout }) => {
    const { subtotal, serviceCharge, gst, total } = calculateTotals(items);

    return (
        <div className="flex flex-col h-full bg-white border-l border-slate-200 shadow-xl w-96">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <h2 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                    Current Order
                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                        {items.length}
                    </span>
                </h2>
                <button
                    onClick={onClear}
                    className="text-slate-400 hover:text-red-500 text-sm flex items-center gap-1 transition-colors"
                    disabled={items.length === 0}
                >
                    <Trash2 size={14} /> Clear
                </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto">
                {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <CreditCard size={32} className="opacity-50" />
                        </div>
                        <p>No items in cart</p>
                        <p className="text-sm mt-2">Select products from the grid to start an order.</p>
                    </div>
                ) : (
                    items.map(item => (
                        <CartItem
                            key={item.id}
                            item={item}
                            onUpdateQuantity={onUpdateQuantity}
                            onRemove={onRemove}
                        />
                    ))
                )}
            </div>

            {/* Summary & Actions */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                <div className="space-y-1 text-sm text-slate-600">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Service Charge (10%)</span>
                        <span>{formatCurrency(serviceCharge)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>GST (6%)</span>
                        <span>{formatCurrency(gst)}</span>
                    </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-200">
                    <span className="font-bold text-lg text-slate-900">Total</span>
                    <span className="font-bold text-xl text-blue-600">{formatCurrency(total)}</span>
                </div>

                <Button
                    className="w-full py-3 text-lg shadow-lg shadow-blue-200"
                    disabled={items.length === 0}
                    onClick={onCheckout}
                >
                    Checkout
                </Button>
            </div>
        </div>
    );
};
