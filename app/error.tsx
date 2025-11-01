'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import {t} from "@/lib/i18n";

/**
 * Error boundary for home page
 */
export default function Error({
                                  error,
                                  reset,
                              }: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Home page error:', error);
    }, [error]);

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
                <AlertCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
                <h2 className="text-2xl font-bold mb-2">{t('errors.general.title')}</h2>
                <p className="text-muted-foreground mb-6">
                    {t('errors.general.page')}
                </p>
                <Button onClick={reset} size="lg">
                    {t('errors.general.retry')}
                </Button>
            </div>
        </div>
    );
}