import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { X, CreditCard, Banknote, Smartphone, Split } from 'lucide-react';

const PaymentMethod = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${active
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50'
            }`}
    >
        <Icon size={24} className="mb-2" />
        <span className="text-sm font-medium">{label}</span>
    </button>
);

export const CheckoutModal = ({ isOpen, onClose, total, onConfirm }) => {
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [amountTendered, setAmountTendered] = useState('');

    if (!isOpen) return null;

    const change = amountTendered ? parseFloat(amountTendered) - total : 0;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-slate-900">Checkout</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 overflow-y-auto">
                    <div className="flex gap-8">
                        {/* Left: Payment Methods */}
                        <div className="flex-1 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-3">Payment Method</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <PaymentMethod
                                        icon={Banknote}
                                        label="Cash"
                                        active={paymentMethod === 'cash'}
                                        onClick={() => setPaymentMethod('cash')}
                                    />
                                    <PaymentMethod
                                        icon={CreditCard}
                                        label="Card"
                                        active={paymentMethod === 'card'}
                                        onClick={() => setPaymentMethod('card')}
                                    />
                                    <PaymentMethod
                                        icon={Smartphone}
                                        label="Wallet"
                                        active={paymentMethod === 'wallet'}
                                        onClick={() => setPaymentMethod('wallet')}
                                    />
                                    <PaymentMethod
                                        icon={Split}
                                        label="Split Bill"
                                        active={paymentMethod === 'split'}
                                        onClick={() => setPaymentMethod('split')}
                                    />
                                </div>
                            </div>

                            {paymentMethod === 'cash' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Amount Tendered</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">MVR</span>
                                        <input
                                            type="number"
                                            className="w-full pl-14 pr-4 py-3 text-lg font-bold rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                            placeholder="0.00"
                                            value={amountTendered}
                                            onChange={(e) => setAmountTendered(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                    {change > 0 && (
                                        <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                                            <p className="text-sm text-emerald-600 font-medium">Change Due</p>
                                            <p className="text-2xl font-bold text-emerald-700">MVR {change.toFixed(2)}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Right: Summary */}
                        <div className="w-72 bg-slate-50 rounded-xl p-6 h-fit">
                            <h3 className="font-medium text-slate-900 mb-4">Order Summary</h3>
                            <div className="space-y-3 text-sm text-slate-600 pb-4 border-b border-slate-200">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>{(total / 1.16).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Tax & Svcs</span>
                                    <span>{(total - (total / 1.16)).toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="pt-4">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="font-medium text-slate-900">Total Amount</span>
                                    <span className="text-2xl font-bold text-blue-600">MVR {total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button
                        size="lg"
                        className="min-w-[200px]"
                        onClick={() => onConfirm({ method: paymentMethod, tendered: amountTendered })}
                    >
                        Complete Payment
                    </Button>
                </div>
            </div>
        </div>
    );
};
