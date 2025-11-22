
import { db } from '../db';
import { inventoryService } from './inventoryService';

export const orderService = {
    async createOrder(items, total, paymentDetails) {
        const order = {
            items,
            total,
            paymentMethod: paymentDetails.method,
            amountTendered: paymentDetails.tendered,
            timestamp: new Date(),
            status: 'completed',
            synced: false
        };

        try {
            // Save order and deduct stock in a transaction if possible, 
            // but Dexie transactions across different stores need to be defined carefully.
            // For simplicity, we'll do them sequentially or use a top-level transaction.

            const id = await db.transaction('rw', db.orders, db.ingredients, db.recipes, async () => {
                const orderId = await db.orders.add(order);
                await inventoryService.deductStockForOrder(items);
                return orderId;
            });

            return { ...order, id };
        } catch (error) {
            console.error('Failed to save order:', error);
            throw error;
        }
    },

    async getOrders() {
        return await db.orders.orderBy('timestamp').reverse().toArray();
    }
};

