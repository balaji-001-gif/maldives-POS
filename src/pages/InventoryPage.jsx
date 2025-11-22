import React, { useState, useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Search, Plus, AlertTriangle } from 'lucide-react';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';

export const InventoryPage = () => {
    const [search, setSearch] = useState('');

    // Live query to get ingredients from Dexie
    const ingredients = useLiveQuery(
        () => db.ingredients.toArray()
    );

    const handleAddIngredient = async () => {
        const name = prompt('Ingredient Name:');
        if (!name) return;
        const stock = parseFloat(prompt('Current Stock:', '0'));
        const unit = prompt('Unit (kg, l, pcs):', 'kg');

        await db.ingredients.add({
            name,
            currentStock: stock,
            unit,
            minStock: 5 // Default low stock threshold
        });
    };

    return (
        <Layout>
            <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900">Inventory Management</h1>
                    <Button onClick={handleAddIngredient}>
                        <Plus size={20} className="mr-2" /> Add Ingredient
                    </Button>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search ingredients..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex-1 overflow-hidden flex flex-col">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-medium">
                                <tr>
                                    <th className="p-4">Ingredient Name</th>
                                    <th className="p-4">Current Stock</th>
                                    <th className="p-4">Unit</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {!ingredients || ingredients.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-slate-400">
                                            No ingredients found. Add some to get started.
                                        </td>
                                    </tr>
                                ) : (
                                    ingredients.filter(i => i.name.toLowerCase().includes(search.toLowerCase())).map(item => (
                                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-4 font-medium text-slate-900">{item.name}</td>
                                            <td className="p-4">{item.currentStock}</td>
                                            <td className="p-4 text-slate-500">{item.unit}</td>
                                            <td className="p-4">
                                                {item.currentStock <= item.minStock ? (
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                        <AlertTriangle size={12} className="mr-1" /> Low Stock
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                                        In Stock
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4 text-right">
                                                <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Edit</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </Layout>
    );
};
