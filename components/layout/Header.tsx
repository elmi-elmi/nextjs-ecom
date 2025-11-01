import Link from "next/link";
import styles from "./Header.module.css";
import CartDropdown from "@/components/layout/CartDropdown";
import {Button} from "@/components/ui/button";
import {Store, User} from "lucide-react";
import {Input} from "@/components/ui/input";
import {t} from "@/lib/i18n";

/**
 * Header component with logo, search, navigation, and cart dropdown
 */
export default function Header() {
    return (
        <>
            <header className={styles.header}>
                <div className={styles.container}>
                    <div className={styles.search}>
                       <Link href="/" className={styles.logo}>
                           <Store className={styles.logoIcon} />
                           <span className={styles.logoText}>{t('common.store')}</span>
                       </Link>

                       <Input
                           placeholder={t('common.search.placeholder')}
                           className={styles.searchInput}
                       />
                   </div>

                    <nav className={styles.nav}>
                        <Link href="/" className={styles.navLink}>
                            {t('common.products')}
                        </Link>
                        <Button variant="ghost" size="sm" className={styles.navLink}>
                            <User />
                            {t('common.login')}
                        </Button>

                        <CartDropdown />
                    </nav>
                </div>
            </header>
        </>
    );
}
