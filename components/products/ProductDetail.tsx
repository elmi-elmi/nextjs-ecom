'use client';

import Image from 'next/image';
import { t } from '@/lib/i18n';
import { formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import styles from './ProductDetail.module.css';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import type { Product } from '@/schemas/product.schema';
import { Card, CardContent } from '@/components/ui/card';
import {useProductDetail} from "@/hooks/useProductDetail";
import ProductBreadcrumb from '@/components/products/BreadCrumb';

interface ProductDetailProps {
    product: Product;
}

const ProductDetailUI = ({ product }: ProductDetailProps) => {
    const router = useRouter();
    const { quantity, handleAddToCart, handleIncrease, handleDecrease } = useProductDetail(product);

    return (
        <div className={styles.wrapper}>
            <div className="flex flex-col gap-3 justify-start items-start mb-6">
                <Button variant="ghost" onClick={() => router.back()}>
                    <ArrowRight className={styles.icon} />
                    {t('products.detail.back')}
                </Button>
                <ProductBreadcrumb title={product.name} />
            </div>

            <div className={styles.grid}>
                <Card className={styles.card}>
                    <CardContent className={styles.cardContent}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className={styles.image}
                                priority
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className={styles.details}>
                    <div>
                        <h1 className={styles.title}>{product.name}</h1>
                        <Badge variant="secondary">{t('products.detail.inStock')}</Badge>
                    </div>

                    <div className={styles.priceBox}>
                        <p className={styles.priceLabel}>{t('products.detail.price')}</p>
                        <p className={styles.priceValue}>
                            {formatPrice(product.price)} {t('common.toman')}
                        </p>
                    </div>

                    <div>
                        <h2 className={styles.subtitle}>{t('products.detail.description')}</h2>
                        <p className={styles.description}>{product.description}</p>
                    </div>

                    <div className={styles.actions}>
                        {quantity > 0 ? (
                            <div className={styles.quantityControls}>
                                <Button variant="outline" onClick={handleDecrease}>
                                    -
                                </Button>
                                <span className={styles.quantity}>{quantity}</span>
                                <Button variant="outline" onClick={handleIncrease}>
                                    +
                                </Button>
                            </div>
                        ) : (
                            <Button onClick={handleAddToCart} size="lg" className={styles.addButton}>
                                <ShoppingCart className={styles.icon} />
                                {t('common.actions.addToCart')}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailUI;
