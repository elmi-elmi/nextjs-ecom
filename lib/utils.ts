import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Format price in Toman currency
 */
export function formatPrice(price: number): string {
    return new Intl.NumberFormat('fa-IR', {
        style: 'decimal',
        maximumFractionDigits: 0,
    }).format(price);
}

/**
 * Format number to Persian digits
 */
export function toPersianNumber(num: number): string {
    const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return num.toString().replace(/\d/g, (digit) => persianDigits[parseInt(digit, 10)] || digit);
}