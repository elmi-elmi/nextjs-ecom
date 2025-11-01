'use client';

import { ShoppingCart } from 'lucide-react';
import dynamic from "next/dynamic";
const Counter = dynamic(() => import('@/components/layout/Counter'), { ssr: false });

/**
 * Cart badge component displaying total items count
 */
 const CartBadge = () => {

    return (
        <div className="relative inline-flex">
            <ShoppingCart className="h-6 w-6" />
            <Counter/>

        </div>
    );
};

 export default CartBadge;