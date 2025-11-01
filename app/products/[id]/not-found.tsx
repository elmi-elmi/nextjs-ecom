import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PackageX } from 'lucide-react';
import {t} from "@/lib/i18n";

/**
 * Not found page for product detail
 */
export default function NotFound() {
    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
                <PackageX className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-bold mb-2">{t('products.detail.notFound.title')}</h2>
                <p className="text-muted-foreground mb-6">
                    {t('products.detail.notFound.message')}
                </p>
                <Button asChild size="lg">
                    <Link href="/">{t('products.detail.notFound.backToHome')}</Link>
                </Button>
            </div>
        </div>
    );
}