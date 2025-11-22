import React from 'react';
import { Layout } from '../components/layout/Layout';
import { OrderCard } from '../components/kds/OrderCard';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';

export const KDSPage = () => {
    // Fetch active orders (not yet completed/served)
    // For now, we'll fetch all orders and filter by status if we had a 'ready' status
    // Let's assume 'completed' means paid, but for KDS we need 'kitchen_status'
    // Since we didn't add 'kitchen_status' to schema, we'll use a local filter or assume all recent orders are active

    const orders = useLiveQuery(
        () => db.orders.orderBy('timestamp').reverse().limit(10).toArray()
    );

    const handleCompleteOrder = async (orderId) => {
        // In a real app, we'd update status to 'served'
        // await db.orders.update(orderId, { status: 'served' });
        alert(`Order #${orderId} marked as ready!`);
    };

    return (
        <Layout>
            <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900">Kitchen Display System</h1>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                            <span>New Orders</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                            <span>Preparing</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-20">
                    {orders?.map(order => (
                        <div key={order.id} className="h-96">
                            <OrderCard order={order} onComplete={handleCompleteOrder} />
                        </div>
                    ))}

                    {!orders?.length && (
                        <div className="col-span-full flex flex-col items-center justify-center h-96 text-slate-400">
                            <p className="text-xl">No active orders</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};
