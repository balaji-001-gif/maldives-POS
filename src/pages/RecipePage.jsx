import React, { useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';
import { Plus, Save, Trash2 } from 'lucide-react';

export const RecipePage = () => {
    const products = useLiveQuery(() => db.products.toArray());
    const ingredients = useLiveQuery(() => db.ingredients.toArray());

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [recipeIngredients, setRecipeIngredients] = useState([]);

    // Load recipe when product is selected
    const handleProductSelect = async (productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        setSelectedProduct(product);

        if (product) {
            const recipes = await db.recipes.where('productId').equals(product.id).toArray();
            setRecipeIngredients(recipes);
        } else {
            setRecipeIngredients([]);
        }
    };

    const handleAddIngredient = () => {
        if (!selectedProduct) return;
        setRecipeIngredients([...recipeIngredients, {
            productId: selectedProduct.id,
            ingredientId: '',
            quantity: 1
        }]);
    };

    const updateIngredient = (index, field, value) => {
        const updated = [...recipeIngredients];
        updated[index] = { ...updated[index], [field]: value };
        setRecipeIngredients(updated);
    };

    const removeIngredient = (index) => {
        const updated = [...recipeIngredients];
        updated.splice(index, 1);
        setRecipeIngredients(updated);
    };

    const saveRecipe = async () => {
        if (!selectedProduct) return;

        // Delete old recipe items
        const oldRecipes = await db.recipes.where('productId').equals(selectedProduct.id).primaryKeys();
        await db.recipes.bulkDelete(oldRecipes);

        // Add new ones
        const validRecipes = recipeIngredients.filter(r => r.ingredientId && r.quantity > 0);
        await db.recipes.bulkAdd(validRecipes.map(r => ({
            productId: selectedProduct.id,
            ingredientId: parseInt(r.ingredientId),
            quantity: parseFloat(r.quantity)
        })));

        alert('Recipe saved successfully!');
    };

    return (
        <Layout>
            <div className="p-6 h-full flex flex-col">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Recipe Management</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                    {/* Left: Product Selection */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-fit">
                        <h2 className="font-medium text-slate-900 mb-4">Select Product</h2>
                        <select
                            className="w-full p-2 border border-slate-200 rounded-lg mb-4"
                            onChange={(e) => handleProductSelect(e.target.value)}
                            value={selectedProduct?.id || ''}
                        >
                            <option value="">-- Choose a Product --</option>
                            {products?.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>

                        {selectedProduct && (
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                                <p className="font-bold">{selectedProduct.name}</p>
                                <p className="text-sm text-slate-500">{selectedProduct.category}</p>
                            </div>
                        )}
                    </div>

                    {/* Right: Recipe Editor */}
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-medium text-slate-900">Ingredients & Costing</h2>
                            <Button onClick={saveRecipe} disabled={!selectedProduct}>
                                <Save size={18} className="mr-2" /> Save Recipe
                            </Button>
                        </div>

                        {!selectedProduct ? (
                            <div className="flex-1 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
                                Select a product to edit its recipe
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-slate-50 text-slate-500">
                                        <tr>
                                            <th className="p-3 text-left">Ingredient</th>
                                            <th className="p-3 text-left">Quantity</th>
                                            <th className="p-3 text-left">Unit</th>
                                            <th className="p-3 w-10"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {recipeIngredients.map((item, index) => (
                                            <tr key={index}>
                                                <td className="p-3">
                                                    <select
                                                        className="w-full p-2 border border-slate-200 rounded-lg"
                                                        value={item.ingredientId}
                                                        onChange={(e) => updateIngredient(index, 'ingredientId', e.target.value)}
                                                    >
                                                        <option value="">Select Ingredient</option>
                                                        {ingredients?.map(i => (
                                                            <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="p-3">
                                                    <input
                                                        type="number"
                                                        className="w-full p-2 border border-slate-200 rounded-lg"
                                                        value={item.quantity}
                                                        onChange={(e) => updateIngredient(index, 'quantity', e.target.value)}
                                                        min="0"
                                                        step="0.01"
                                                    />
                                                </td>
                                                <td className="p-3 text-slate-500">
                                                    {ingredients?.find(i => i.id === parseInt(item.ingredientId))?.unit || '-'}
                                                </td>
                                                <td className="p-3">
                                                    <button onClick={() => removeIngredient(index)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                <Button variant="secondary" className="mt-4 w-full" onClick={handleAddIngredient}>
                                    <Plus size={16} className="mr-2" /> Add Ingredient
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};
