import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import styles from './ProductCard.module.css';
import { Card, CardContent } from '@/components/ui/card';
import type { Product } from '@/schemas/product.schema';

interface ProductCardProps {
    product: Product;
}

/**
 * Product card component for displaying product in grid
 */
export const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <Link href={`/products/${product.id}`} className={styles.cardLink}>
            <Card className={styles.card}>
                <CardContent className="p-0">
                    <div className={styles.imageWrapper}>
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 33vw, 25vw"
                            className={styles.image}
                            priority={true}
                            fetchPriority={"high"}
                        />
                    </div>
                    <div className={styles.content}>
                        <h2 className={styles.title}>{product.name}</h2>
                        <p className={styles.price}>
                            {formatPrice(product.price)} تومان
                        </p>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};

