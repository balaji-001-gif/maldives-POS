import React, { forwardRef } from 'react';
import { formatCurrency } from '../../utils/tax';

export const Receipt = forwardRef(({ order, settings }, ref) => {
    if (!order) return null;

    const { items, total, paymentMethod, amountTendered, timestamp, id } = order;

    // Calculate tax details again for display if not saved in order
    // Ideally order should have these saved, but we can recalc for now
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceCharge = subtotal * 0.10;
    const gst = (subtotal + serviceCharge) * 0.06;

    return (
        <div ref={ref} className="p-8 bg-white text-black font-mono text-sm max-w-[80mm] mx-auto hidden print:block">
            <div className="text-center mb-4">
                <h1 className="font-bold text-xl uppercase">{settings?.businessName || 'Maldives Restaurant'}</h1>
                <p>{settings?.address || 'Male, Maldives'}</p>
                <p>TIN: {settings?.tin || '12345678'}</p>
                <h2 className="font-bold text-lg mt-2 border-b border-black pb-1 inline-block">TAX INVOICE</h2>
            </div>

            <div className="mb-4">
                <div className="flex justify-between">
                    <span>Inv No:</span>
                    <span>{id}</span>
                </div>
                <div className="flex justify-between">
                    <span>Date:</span>
                    <span>{new Date(timestamp).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                    <span>Time:</span>
                    <span>{new Date(timestamp).toLocaleTimeString()}</span>
                </div>
            </div>

            <div className="border-t border-b border-black py-2 mb-4">
                <div className="grid grid-cols-12 font-bold mb-1">
                    <span className="col-span-6">Item</span>
                    <span className="col-span-2 text-right">Qty</span>
                    <span className="col-span-4 text-right">Amt</span>
                </div>
                {items.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 mb-1">
                        <span className="col-span-6 truncate">{item.name}</span>
                        <span className="col-span-2 text-right">{item.quantity}</span>
                        <span className="col-span-4 text-right">{formatCurrency(item.price * item.quantity).replace('MVR', '')}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-1 mb-4">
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
                <div className="flex justify-between font-bold text-lg border-t border-black pt-1 mt-1">
                    <span>Grand Total</span>
                    <span>{formatCurrency(total)}</span>
                </div>
            </div>

            <div className="mb-4 border-b border-black pb-2">
                <div className="flex justify-between">
                    <span>Paid via {paymentMethod}</span>
                    <span>{formatCurrency(total)}</span>
                </div>
                {amountTendered && (
                    <>
                        <div className="flex justify-between">
                            <span>Tendered</span>
                            <span>{formatCurrency(amountTendered)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Change</span>
                            <span>{formatCurrency(amountTendered - total)}</span>
                        </div>
                    </>
                )}
            </div>

            <div className="text-center text-xs">
                <p>Thank you for dining with us!</p>
                <p>Price includes GST</p>
            </div>
        </div>
    );
});

Receipt.displayName = 'Receipt';
