import type { Product } from '@/schemas/product.schema';
import {t} from "@/lib/i18n";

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
export function generateMockProducts(count = 100): Product[] {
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
// export const mockProducts: Product[] = [
//     {
//         id: 'p1',
//         name: 'لپتاپ ایسوس مدل VivoBook',
//         price: 25000000,
//         imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop',
//         description: 'لپتاپ قدرتمند با پردازنده Intel Core i7 نسل 12، رم 16GB DDR4، هارد 512GB SSD، کارت گرافیک مجزا و صفحه نمایش 15.6 اینچ Full HD',
//     },
//     {
//         id: 'p2',
//         name: 'گوشی سامسونگ Galaxy S24 Ultra',
//         price: 45000000,
//         imageUrl: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=600&fit=crop',
//         description: 'گوشی هوشمند پرچمدار با دوربین 200 مگاپیکسل، پردازنده Snapdragon 8 Gen 3، رم 12GB، حافظه 256GB و باتری 5000mAh',
//     },
//     {
//         id: 'p3',
//         name: 'هدفون بی‌سیم Sony WH-1000XM5',
//         price: 8500000,
//         imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
//         description: 'هدفون بلوتوثی حرفه‌ای با قابلیت حذف نویز فعال، کیفیت صدای بی‌نظیر، باتری 30 ساعته و طراحی راحت',
//     },
//     {
//         id: 'p4',
//         name: 'تبلت اپل iPad Pro 12.9',
//         price: 38000000,
//         imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
//         description: 'تبلت قدرتمند با تراشه M2، صفحه نمایش Liquid Retina XDR، حافظه 256GB، دوربین 12 مگاپیکسل و پشتیبانی از Apple Pencil',
//     },
//     {
//         id: 'p5',
//         name: 'ساعت هوشمند Apple Watch Series 9',
//         price: 15000000,
//         imageUrl: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=600&fit=crop',
//         description: 'ساعت هوشمند با تراشه S9 SiP، صفحه نمایش Retina همیشه روشن، سنسورهای سلامتی پیشرفته و مقاومت در برابر آب',
//     },
//     {
//         id: 'p6',
//         name: 'کیبورد مکانیکی Keychron K8',
//         price: 3200000,
//         imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop',
//         description: 'کیبورد مکانیکی بی‌سیم با سوئیچ‌های Hot-swappable، بک‌لایت RGB، اتصال بلوتوث و کابلی، سازگار با ویندوز و macOS',
//     },
//     {
//         id: 'p7',
//         name: 'موس گیمینگ Logitech G502',
//         price: 1800000,
//         imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop',
//         description: 'موس گیمینگ با سنسور HERO 25K، 11 دکمه قابل برنامه‌ریزی، سیستم وزنه‌ای قابل تنظیم و نورپردازی RGB',
//     },
//     {
//         id: 'p8',
//         name: 'مانیتور Dell UltraSharp 27',
//         price: 12000000,
//         imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&h=600&fit=crop',
//         description: 'مانیتور 27 اینچ 4K با پنل IPS، پوشش رنگی 99% sRGB، فریم ریت 60Hz، پورت USB-C و قابلیت تنظیم ارتفاع',
//     },
//     {
//         id: 'p9',
//         name: 'هارد اکسترنال Samsung T7',
//         price: 4500000,
//         imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&h=600&fit=crop',
//         description: 'حافظه SSD اکسترنال 1TB با سرعت خواندن تا 1050MB/s، اتصال USB 3.2 Gen 2، طراحی کامپکت و مقاوم در برابر ضربه',
//     },
//     {
//         id: 'p10',
//         name: 'دوربین Canon EOS R6',
//         price: 85000000,
//         imageUrl: 'https://images.unsplash.com/photo-1606980702021-6fabc02f5de3?w=800&h=600&fit=crop',
//         description: 'دوربین فول‌فریم میرورلس با سنسور 20 مگاپیکسل، فیلم‌برداری 4K 60fps، تثبیت تصویر 8 استاپ و فوکوس اتوماتیک دوگانه',
//     },
//     {
//         id: 'p11',
//         name: 'پرینتر HP LaserJet Pro',
//         price: 9500000,
//         imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&h=600&fit=crop',
//         description: 'پرینتر لیزری سیاه و سفید با سرعت چاپ 40 صفحه در دقیقه، چاپ دو طرفه خودکار، WiFi و ظرفیت سینی 250 برگ',
//     },
//     {
//         id: 'p12',
//         name: 'روتر Asus RT-AX88U',
//         price: 6800000,
//         imageUrl: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=800&h=600&fit=crop',
//         description: 'روتر گیمینگ Wi-Fi 6 با سرعت تا 6000Mbps، 8 پورت گیگابیت LAN، پردازنده Quad-core و امنیت AiProtection Pro',
//     },
// ];