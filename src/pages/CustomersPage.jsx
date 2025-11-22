import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Search, Plus, User, Phone, CreditCard } from 'lucide-react';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';
import { formatCurrency } from '../utils/tax';

export const CustomersPage = () => {
    const [search, setSearch] = useState('');
    const customers = useLiveQuery(() => db.customers.toArray());

    const handleAddCustomer = async () => {
        const name = prompt('Customer Name:');
        if (!name) return;
        const phone = prompt('Phone Number:');

        await db.customers.add({
            name,
            phone,
            creditBalance: 0,
            history: []
        });
    };

    const filteredCustomers = customers?.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search)
    );

    return (
        <Layout>
            <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900">Customer Management</h1>
                    <Button onClick={handleAddCustomer}>
                        <Plus size={20} className="mr-2" /> Add Customer
                    </Button>
                </div>

                {/* Search */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by name or phone..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-20">
                    {filteredCustomers?.map(customer => (
                        <div key={customer.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                                        <User size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900">{customer.name}</h3>
                                        <div className="flex items-center text-sm text-slate-500">
                                            <Phone size={12} className="mr-1" /> {customer.phone}
                                        </div>
                                    </div>
                                </div>
                                <button className="text-blue-600 text-sm font-medium hover:underline">Edit</button>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-lg mb-4">
                                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Credit Balance</p>
                                <div className="flex justify-between items-end">
                                    <span className={`text-xl font-bold ${customer.creditBalance > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                                        {formatCurrency(customer.creditBalance)}
                                    </span>
                                    <button className="text-xs bg-white border border-slate-200 px-2 py-1 rounded hover:bg-slate-100">
                                        View History
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="secondary" size="sm" className="flex-1">
                                    <CreditCard size={14} className="mr-1" /> Add Credit
                                </Button>
                                <Button variant="primary" size="sm" className="flex-1">
                                    Settle
                                </Button>
                            </div>
                        </div>
                    ))}

                    {filteredCustomers?.length === 0 && (
                        <div className="col-span-full text-center py-12 text-slate-400">
                            No customers found.
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};
