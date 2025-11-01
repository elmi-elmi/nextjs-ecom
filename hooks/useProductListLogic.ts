'use client';

import { useEffect, useRef } from 'react';
import { useProducts } from '@/hooks/use-products';

/**
 * Custom hook for product list logic with infinite scroll using Intersection Observer
 * 
 * @returns Object containing products array, loading states, error info, and observer target ref
 */
export const useProductListLogic = () => {
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error,
    } = useProducts();

    const observerTarget = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            {
                threshold: 0.1,
                rootMargin: '50%',
            }
        );

        const currentTarget = observerTarget.current;
        if (currentTarget) observer.observe(currentTarget);

        return () => {
            if (currentTarget) observer.unobserve(currentTarget);
        };
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    const products = data?.pages.flatMap((page) => page.products) ?? [];

    return {
        observerTarget,
        products,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error,
    };
};
