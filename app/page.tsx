

import {t} from "@/lib/i18n";
import type { Metadata } from 'next';
import {fetchProducts} from "@/hooks/use-products";
import {dehydrate, HydrationBoundary, QueryClient} from "@tanstack/react-query";
import { ProductList } from '@/components/products/ProductList';

export const metadata: Metadata = {
    title: t('metadata.home.title') ,
    description:t('metadata.home.description'),
    openGraph: {
        title: t("metadata.home.ogTitle"),
        description: t("metadata.home.ogDescription"),
    },
};

/**
 * Home page displaying product listing with infinite scroll
 */
export default async function HomePage() {
    const queryClient = new QueryClient();

    await queryClient.prefetchInfiniteQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
        initialPageParam: 1,
    });

    const dehydratedState = dehydrate(queryClient);
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">{t('products.title')}</h1>
                <p className="text-muted-foreground">
                    {t('products.subtitle')}
                </p>
            </div>

                <HydrationBoundary state={dehydratedState}>
                    <ProductList />
                </HydrationBoundary>

        </div>
    );
}