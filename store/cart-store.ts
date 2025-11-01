import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartState } from '@/types/cart';
import type { Product } from '@/schemas/product.schema';

/**
 * Zustand store for managing shopping cart state with localStorage persistence
 */
export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            totalItems: 0,

            /**
             * Add product to cart or increment quantity if already exists
             * 
             * @param product - Product to add to cart
             */
            addItem: (product: Product) => {
                set((state) => {
                    const existingItem = state.items.find((item) => item.id === product.id);

                    if (existingItem) {
                        const updatedItems =  state.items.map((item) =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        )
                        return {
                            items: updatedItems,
                            totalItems: updatedItems.reduce((t, i) => t + i.quantity, 0)
                        };
                    }
                    const updatedItems = [...state.items, { ...product, quantity: 1 }]

                    return {
                        items: updatedItems,
                        totalItems: updatedItems.reduce((t, i) => t + i.quantity, 0),

                    };
                });
            },

            /**
             * Remove product from cart by ID
             * 
             * @param productId - ID of product to remove
             */
            removeItem: (productId: string) => {
                set((state) => {
                    const updatedItems = state.items.filter((item) => item.id !== productId);
                    return {
                        items: updatedItems,
                        totalItems: updatedItems.reduce((t, i) => t + i.quantity, 0),
                    };
                });
            },

            /**
             * Update quantity of a product in cart
             * 
             * @param productId - ID of product to update
             * @param quantity - New quantity (if <= 0, item is removed)
             */
            updateQuantity: (productId: string, quantity: number) => {
                if (quantity <= 0) {
                    get().removeItem(productId);
                    return;
                }

                set((state) => {
                    const updatedItems = state.items.map((item) =>
                        item.id === productId ? { ...item, quantity } : item
                    );
                    return {
                        items: updatedItems,
                        totalItems: updatedItems.reduce((t, i) => t + i.quantity, 0),
                    };
                });
            },

            /**
             * Clear all items from cart
             */
            clearCart: () => {
                set({ items: [] });
            },

            /**
             * Get total number of items in cart
             * 
             * @returns Total quantity of all items
             */
            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            /**
             * Get total price of all items in cart
             * 
             * @returns Total price (price * quantity for each item)
             */
            getTotalPrice: () => {
                return get().items.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                );
            },
        }),
        {
            name: 'cart-storage',
        }
    )
);