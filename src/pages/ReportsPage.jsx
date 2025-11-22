import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';
import { formatCurrency } from '../utils/tax';
import { BarChart, Calendar, TrendingUp, DollarSign } from 'lucide-react';

export const ReportsPage = () => {
    const orders = useLiveQuery(() => db.orders.toArray());

    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        avgOrderValue: 0,
        topItems: []
    });

    useEffect(() => {
        if (orders) {
            const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
            const totalOrders = orders.length;
            const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

            // Calculate top items
            const itemCounts = {};
            orders.forEach(order => {
                order.items.forEach(item => {
                    itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
                });
            });

            const topItems = Object.entries(itemCounts)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 5)
                .map(([name, count]) => ({ name, count }));

            setStats({ totalSales, totalOrders, avgOrderValue, topItems });
        }
    }, [orders]);

    return (
        <Layout>
            <div className="p-6 h-full overflow-y-auto">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Reports & Analytics</h1>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                                <DollarSign size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Total Sales</p>
                                <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(stats.totalSales)}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
                                <BarChart size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Total Orders</p>
                                <h3 className="text-2xl font-bold text-slate-900">{stats.totalOrders}</h3>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Avg. Order Value</p>
                                <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(stats.avgOrderValue)}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Top Selling Items */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
                    <h2 className="font-bold text-lg text-slate-900 mb-4">Top Selling Items</h2>
                    <div className="space-y-4">
                        {stats.topItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <span className="w-6 text-slate-400 font-bold">#{index + 1}</span>
                                <div className="flex-1">
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-slate-900">{item.name}</span>
                                        <span className="text-slate-500">{item.count} sold</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500 rounded-full"
                                            style={{ width: `${(item.count / stats.topItems[0].count) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                        {stats.topItems.length === 0 && (
                            <p className="text-slate-400 text-center py-4">No sales data available yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};
