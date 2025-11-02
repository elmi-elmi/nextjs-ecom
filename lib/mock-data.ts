
import {t} from "@/lib/i18n";
import type { Product } from '@/schemas/product.schema';

const names = ['ایسوس', 'لنوو', 'اپل', 'دل', 'اچ‌پی'];
const models = ['VivoBook', 'ThinkPad', 'MacBook Pro', 'XPS', 'Pavilion'];

/**
 * Get random element from array
 */
function randomFrom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate mock products for testing and development
 */
export function generateMockProducts(count = 40): Product[] {
    return Array.from({ length: count }, (_, i) => ({
        id: `p${i + 1}`,
        name: `لپتاپ ${randomFrom(names)} مدل ${randomFrom(models)}`,
        price: Math.floor(Math.random() * 40000000) + 5000000,
        imageUrl: `https://picsum.photos/seed/${i}/600/400`,
        description: t('mockData.description'),
    }));
}

let mock: null | Product[] = null;

/**
 * Get mock products (singleton pattern)
 */
export const getMockProducts = (): Product[] => {
    if(!mock){
        mock = generateMockProducts()
    }
    return mock
}
