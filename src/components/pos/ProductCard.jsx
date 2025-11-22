import React from 'react';
import { Plus } from 'lucide-react';

export const ProductCard = ({ product, onAdd }) => {
    return (
        <div
            className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden cursor-pointer hover:shadow-md transition-all group"
            onClick={() => onAdd(product)}
        >
            <div className="h-32 bg-slate-100 relative overflow-hidden">
                {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 text-4xl font-bold bg-slate-50">
                        {product.name.charAt(0)}
                    </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                <button className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-blue-600">
                    <Plus size={20} />
                </button>
            </div>
            <div className="p-3">
                <h3 className="font-medium text-slate-900 truncate">{product.name}</h3>
                <div className="flex justify-between items-center mt-1">
                    <span className="text-sm text-slate-500">{product.category}</span>
                    <span className="font-bold text-blue-600">MVR {product.price.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
};
