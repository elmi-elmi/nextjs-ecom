
import {t} from "@/lib/i18n";
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {getMockProducts} from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';
import ProductDetail from "@/components/products/ProductDetail";

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

/**
 * Generate static params for all products
 */
export async function generateStaticParams() {
    return getMockProducts().map((product) => ({
        id: product.id,
    }));
}

/**
 * Generate metadata for product page
 */
export async function generateMetadata({
                                           params,
                                       }: ProductPageProps): Promise<Metadata> {
    const { id } = await params;
    const product = getMockProducts().find((p) => p.id === id);

    if (!product) {
        return {
            title:t('metadata.product.notFoundTitle'),
        };
    }

    return {
        title: `${product.name} `,
        description: product.description,
        openGraph: {
            title: product.name,
            description: product.description,
            images: [product.imageUrl],
            type: 'website',
        },
    };
}

/**
 * Fetch product data
 */
async function getProduct(id: string) {
    const product = getMockProducts().find(p => p.id === id);
    return product || null;
}

/**
 * Product detail page component
 */
export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Suspense fallback={<ProductDetailSkeleton />}>
                {/*<Loading/>*/}
                <ProductDetail product={product} />
            </Suspense>
        </div>
    );
}

function ProductDetailSkeleton() {
    return (
        <div className="max-w-6xl mx-auto">
            <Skeleton className="h-10 w-24 mb-6" />
            <div className="grid md:grid-cols-2 gap-8">
                <Skeleton className="w-full aspect-square" />
                <div className="space-y-6">
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
        </div>
    );
}