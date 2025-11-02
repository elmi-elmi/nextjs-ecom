'use client';

import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingCart, Plus, Minus } from "lucide-react";
import styles from "./CartDropdown.module.css";
import {useCartStore} from "@/store/cart-store";
import {t} from "@/lib/i18n";
import {formatPrice} from "@/lib/utils";
import Image from "next/image";

/**
 * Cart dropdown component showing cart items and total price
 */
export default function CartDropdown() {
    const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore();

    const totalPrice = getTotalPrice();

    return (
        <DropdownMenu dir={"rtl"} modal={false}>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={styles.cartTrigger}>
                    <ShoppingCart size={22} />
                    {items.length > 0 && <span className={styles.cartCount}>{items.length}</span>}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className={styles.dropdown}>
                {items.length === 0 ? (
                    <div className={styles.empty}>{t('common.cart.empty')}</div>
                ) : (
                    <div className={styles.items}>
                        {items.map((item) => (
                            <div key={item.id} className={styles.item}>
                                <div className={"relative size-8"}>
                                    <Image
                                        src={item.imageUrl} alt={item.name} className={styles.image}
                                        fill
                                        sizes="(max-width: 768px) 2rem, 2rem"
                                        priority
                                    />
                                </div>


                                <div className={styles.details}>
                                    <div className={styles.name}>{item.name}</div>
                                    <div className={styles.price}>{formatPrice(item.price)} {t('common.toman')}</div>
                                    <div className={styles.actions}>
                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() =>
                                                item.quantity === 1
                                                    ? removeItem(item.id)
                                                    : updateQuantity(item.id, item.quantity - 1)
                                            }
                                        >
                                            {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                                        </button>
                                        <span className={styles.quantity}>{item.quantity}</span>

                                        <button
                                            className={styles.qtyBtn}
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {items.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            {t('common.cart.total')} <span>{formatPrice(totalPrice)} {t('common.toman')}</span>
                        </div>
                        <Button size="sm" className={styles.checkoutBtn}>
                            {t('common.cart.continue')}
                        </Button>
                    </div>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
