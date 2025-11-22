import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Table } from '../components/floor/Table';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';

// Dummy Data
const INITIAL_TABLES = [
    { id: 1, name: 'T1', seats: 4, status: 'occupied', shape: 'rect' },
    { id: 2, name: 'T2', seats: 2, status: 'available', shape: 'rect' },
    { id: 3, name: 'T3', seats: 6, status: 'reserved', shape: 'rect' },
    { id: 4, name: 'T4', seats: 4, status: 'available', shape: 'round' },
    { id: 5, name: 'T5', seats: 8, status: 'billed', shape: 'rect' },
    { id: 6, name: 'T6', seats: 2, status: 'available', shape: 'round' },
];

export const FloorPage = () => {
    const [tables, setTables] = useState(INITIAL_TABLES);

    const handleTableClick = (table) => {
        // Toggle status for demo
        const nextStatus = {
            available: 'occupied',
            occupied: 'billed',
            billed: 'available',
            reserved: 'occupied'
        };

        setTables(prev => prev.map(t =>
            t.id === table.id ? { ...t, status: nextStatus[t.status] || 'available' } : t
        ));
    };

    return (
        <Layout>
            <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-900">Floor Plan</h1>
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-white border border-slate-300"></span>
                            <span>Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-100 border border-red-300"></span>
                            <span>Occupied</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-amber-100 border border-amber-300"></span>
                            <span>Reserved</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-blue-100 border border-blue-300"></span>
                            <span>Billed</span>
                        </div>
                    </div>
                    <Button>
                        <Plus size={20} className="mr-2" /> Add Table
                    </Button>
                </div>

                <div className="bg-slate-100 rounded-xl p-8 flex-1 overflow-y-auto border-2 border-dashed border-slate-200">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                        {tables.map(table => (
                            <Table key={table.id} table={table} onClick={handleTableClick} />
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};
