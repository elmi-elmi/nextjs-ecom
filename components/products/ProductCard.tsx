import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import type { Product } from '@/schemas/product.schema';
import { formatPrice } from '@/lib/utils';
import { t } from '@/lib/i18n';
import styles from './ProductCard.module.css';

interface ProductCardProps {
    product: Product;
    isFirstRow: boolean;
}

/**
 * Product card component for displaying product in grid
 */
export const ProductCard = ({ product, isFirstRow }: ProductCardProps) => {
    return (
        <Link href={`/products/${product.id}`} className={styles.cardLink}>
            <Card className={styles.card}>
                <CardContent className="p-0">
                    <div className={styles.imageWrapper}>
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className={styles.image}
                            loading={isFirstRow ? 'eager' : 'lazy'}
                            priority={isFirstRow}
                            fetchPriority={isFirstRow ? "high" : "auto"}
                        />
                    </div>
                    <div className={styles.content}>
                        <h2 className={styles.title}>{product.name}</h2>
                        <p className={styles.price}>
                            {formatPrice(product.price)} {t('common.toman')}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};

