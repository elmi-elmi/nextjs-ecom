import { useInfiniteQuery } from '@tanstack/react-query';
import type { ProductsResponse } from '@/schemas/product.schema';

/**
 * Fetch paginated products from API
 * 
 * @param params - Object containing pageParam for pagination
 * @param params.pageParam - Page number to fetch (default: 1)
 * @returns Promise resolving to ProductsResponse with products array and pagination info
 */
export const fetchProducts = async ({
                                        pageParam = 1,
                                    }: {
    pageParam?: number;
}): Promise<ProductsResponse> => {
    const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/products?page=${pageParam}`,
        { cache: 'no-store' }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }

    return response.json();
};

/**
 * Custom hook for fetching products with infinite scroll support
 * 
 * @returns Infinite query result with products, loading states, and pagination helpers
 */
export const useProducts = () => {
    return useInfiniteQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
        initialPageParam: 1,
        getNextPageParam: (lastPage) =>
            lastPage.hasMore ? lastPage.page + 1 : undefined,
    });
};
