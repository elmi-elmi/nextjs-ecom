"use client"

import {Badge} from "@/components/ui/badge";
import {toPersianNumber} from "@/lib/utils";
import {useCartStore} from "@/store/cart-store";

/**
 * Counter component displaying total cart items count as badge
 */
const Counter = () => {
    const totalItems = useCartStore((state) => state.totalItems);

    return   totalItems > 0 ? (
        <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 min-w-5 flex items-center justify-center p-1"
        >
            {toPersianNumber(totalItems)}
        </Badge>
    ): null
}

export default Counter;