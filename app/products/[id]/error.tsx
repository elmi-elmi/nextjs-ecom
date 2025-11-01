'use client';

import {t} from "@/lib/i18n";
import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

/**
 * Error boundary for product detail page
 */
export default function Error({
                                  error,
                                  reset,
                              }: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const router = useRouter();

    useEffect(() => {
        console.error('Product page error:', error);
    }, [error]);

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
                <AlertCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
                <h2 className="text-2xl font-bold mb-2">{t('errors.general.title')}</h2>
                <p className="text-muted-foreground mb-6">
                    {t('errors.general.product')}
                </p>
                <div className="flex gap-4 justify-center">
                    <Button onClick={reset}>{t('errors.general.retry')}</Button>
                    <Button variant="outline" onClick={() => router.push('/')}>
                        {t('errors.general.backToHome')}
                    </Button>
                </div>
            </div>
        </div>
    );
}