import { db } from '../db';

export const inventoryService = {
    // Deduct stock based on order items
    async deductStockForOrder(items) {
        await db.transaction('rw', db.ingredients, db.recipes, async () => {
            for (const item of items) {
                // Find recipe for this product
                const recipeItems = await db.recipes.where('productId').equals(item.id).toArray();

                if (recipeItems.length > 0) {
                    // Deduct each ingredient
                    for (const recipeItem of recipeItems) {
                        const ingredient = await db.ingredients.get(recipeItem.ingredientId);
                        if (ingredient) {
                            const deduction = recipeItem.quantity * item.quantity;
                            await db.ingredients.update(recipeItem.ingredientId, {
                                currentStock: ingredient.currentStock - deduction
                            });
                        }
                    }
                } else {
                    // If no recipe, maybe deduct the item itself if it's tracked as a direct product-ingredient?
                    // For now, we assume only recipe-based deduction or direct mapping if needed.
                    console.warn(`No recipe found for product ${item.name} (${item.id})`);
                }
            }
        });
    },

    // Check if enough stock exists for an order (optional, for pre-check)
    async checkStockAvailability(items) {
        // Implementation for pre-order validation
        return true;
    }
};
