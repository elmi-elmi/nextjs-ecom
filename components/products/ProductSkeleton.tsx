import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import Link from "next/link";
import styles from "@/components/products/ProductCard.module.css";
import Image from "next/image";
import {formatPrice} from "@/lib/utils";

/**
 * Loading skeleton for product cards
 */
export const ProductSkeleton = () => {
    return (
        <Card>
            <CardContent className="p-4">
                <Skeleton className="w-full h-48 mb-4" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
            </CardContent>
        </Card>
    );
};

/**
 * Grid of loading skeletons
 */
export const ProductSkeletonGrid = ({ count = 6 }: { count?: number }) => {
    return (

        <>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className={styles.cardLink}>
                    <Card className={styles.card}>
                        <CardContent className="p-0">
                            <div className={styles.imageWrapper}>
                                <div
                                    // src={product.imageUrl}
                                    // alt={product.name}
                                    // fill
                                    // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className={styles.image}
                                    // loading="lazy"
                                />
                            </div>
                            <div className={styles.content}>
                                <Skeleton  className={styles.title}>
                                    <div className={'h-6'}></div>
                                </Skeleton>
                                <Skeleton  className={styles.price}>
                                    <div className={'h-[6.75rem]'}></div>
                                </Skeleton>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </>
    );
};