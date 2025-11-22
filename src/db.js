import Dexie from 'dexie';

export const db = new Dexie('MaldivesPOS');

db.version(1).stores({
    products: '++id, name, category, barcode', // Primary key and indexed props
    ingredients: '++id, name, unit, currentStock, minStock',
    recipes: '++id, productId, ingredientId, quantity', // Mapping table
    categories: '++id, name',
    orders: '++id, timestamp, status, paymentMethod',
    customers: '++id, phone, name, creditBalance',
    settings: 'key, value' // Key-value store for app settings
});

// Seed initial data if needed (optional)
db.on('populate', () => {
    // We can populate some default categories or settings here
});
