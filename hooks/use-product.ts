import { useQuery } from '@tanstack/react-query';
import type { Product } from '@/schemas/product.schema';

/**
 * Fetch single product by ID
 */
const fetchProduct = async (id: string): Promise<Product> => {
    const response = await fetch(`/api/products/${id}`);

    if (!response.ok) {
        throw new Error('Failed to fetch product');
    }

    return response.json();
};

/**
 * Custom hook for fetching a single product
 */
export const useProduct = (id: string) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProduct(id),
        staleTime: 1000 * 60 * 5,
    });
};