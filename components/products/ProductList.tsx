'use client';

import {t} from "@/lib/i18n";
import { Button } from '@/components/ui/button';
import {ProductCard} from "@/components/products/ProductCard";
import {useProductListLogic} from "@/hooks/useProductListLogic";
import {ProductSkeletonGrid} from "@/components/products/ProductSkeleton";

/**
 * Product list component with infinite scroll and error handling
 */
export const ProductList = () => {
    const {
        observerTarget,
        products,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error,
    } = useProductListLogic();

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ProductSkeletonGrid count={12} />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-center py-12">
                <p className="text-red-600 mb-4">
                    {t('products.list.loadError', { error: error?.message || "Unknown error" })}
                </p>
                <Button onClick={() => window.location.reload()}>{t('common.actions.retry')}</Button>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600">{t('products.list.notFound')}</p>
            </div>
        );
    }

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        isFirstRow = {index < 12}
                    />
                ))}
            </div>

            {hasNextPage && (
                <div ref={observerTarget} className="mt-8">
                    {isFetchingNextPage && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <ProductSkeletonGrid count={3} />
                        </div>
                    )}
                </div>
            )}

            {!hasNextPage && products.length > 0 && (
                <p className="text-center text-gray-500 mt-8">
                    {t('products.list.allDisplayed')}
                </p>
            )}
        </div>
    );
};
