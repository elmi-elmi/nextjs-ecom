'use client';

import { useCartStore } from '@/store/cart-store';
import type { Product } from '@/schemas/product.schema';

export const useProductDetail = (product: Product) => {
    const addItem = useCartStore((state) => state.addItem);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);
    const items = useCartStore((state) => state.items);

    const existingItem = items.find((item) => item.id === product.id);
    const quantity = existingItem?.quantity ?? 0;

    const handleAddToCart = () => addItem(product);

    const handleIncrease = () => updateQuantity(product.id, quantity + 1);

    const handleDecrease = () => {
        if (quantity > 1) updateQuantity(product.id, quantity - 1);
        else removeItem(product.id);
    };

    return {
        quantity,
        handleAddToCart,
        handleIncrease,
        handleDecrease,
    };
};
