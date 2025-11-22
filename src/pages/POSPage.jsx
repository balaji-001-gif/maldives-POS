import React, { useState, useEffect } from 'react';
import { ProductGrid } from '../components/pos/ProductGrid';
import { Cart } from '../components/pos/Cart';
import { Layout } from '../components/layout/Layout';
import { CheckoutModal } from '../components/pos/CheckoutModal';
import { orderService } from '../services/orderService';

// Dummy Data
const DUMMY_PRODUCTS = [
    { id: 1, name: 'Maldivian Tuna Curry', category: 'Mains', price: 150, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80' },
    { id: 2, name: 'Garudhiya (Fish Soup)', category: 'Soups', price: 95, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80' },
    { id: 3, name: 'Mas Huni & Roshi', category: 'Breakfast', price: 85, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80' },
    { id: 4, name: 'Fresh Coconut Water', category: 'Drinks', price: 45, image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500&q=80' },
    { id: 5, name: 'Chocolate Brownie', category: 'Desserts', price: 65, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80' },
    { id: 6, name: 'Espresso', category: 'Drinks', price: 35, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&q=80' },
    { id: 7, name: 'Grilled Reef Fish', category: 'Mains', price: 220, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80' },
    { id: 8, name: 'Lobster Platter', category: 'Mains', price: 450, image: 'https://images.unsplash.com/photo-1553659971-f01207815844?w=500&q=80' },
];

export const POSPage = () => {
    const [cart, setCart] = useState([]);

    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return;
        setCart(prev => prev.map(item =>
            item.id === id ? { ...item, quantity } : item
        ));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        if (confirm('Are you sure you want to clear the cart?')) {
            setCart([]);
        }
    };

    const handleCheckout = () => {
        setIsCheckoutOpen(true);
    };

    const handlePaymentConfirm = async (paymentDetails) => {
        try {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal * 1.16; // Approx tax calc for now

            await orderService.createOrder(cart, total, paymentDetails);

            setCart([]);
            setIsCheckoutOpen(false);
            alert('Order completed successfully!');
        } catch (error) {
            alert('Failed to process order');
        }
    };

    const calculateTotal = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        return subtotal + (subtotal * 0.06) + (subtotal * 0.10);
    };

    return (
        <Layout>
            <div className="flex h-full">
                <div className="flex-1 h-full overflow-hidden">
                    <ProductGrid products={DUMMY_PRODUCTS} onAddToCart={addToCart} />
                </div>
                <Cart
                    items={cart}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                    onClear={clearCart}
                    onCheckout={handleCheckout}
                />
            </div>

            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                total={calculateTotal()}
                onConfirm={handlePaymentConfirm}
            />
        </Layout>
    );
};
