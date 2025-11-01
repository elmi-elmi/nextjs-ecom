import type {Metadata, Viewport} from 'next';
import { Vazirmatn } from 'next/font/google';

import './globals.css';
import {Providers} from "@/providers/Providers";
import Header from "@/components/layout/Header";
import {t} from "@/lib/i18n";

const vazirmatn = Vazirmatn({
    subsets: ['arabic'],
    display: 'swap',
});

export const metadata: Metadata = {
    title: t('metadata.layout.title'),
    description: t('metadata.layout.description'),
    keywords: t('metadata.home.keywords'),
    authors: [{name:t('metadata.layout.name')}],
    openGraph: {
        title: t("metadata.layout.openGraph.title"),
        description: t("metadata.layout.openGraph.description"),
        type: 'website',
        locale: 'fa_IR',
        siteName:t('metadata.layout.openGraph.siteName'),
    },
    robots: {
        index: true,
        follow: true,
    },

};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

/**
 * Root layout component wrapping the entire application
 */
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl">
        <body className={vazirmatn.className}>
        <Providers>
            <Header />
            <main className="min-h-screen">
                {children}
            </main>
            <footer className="border-t mt-20 py-8">
                <div className="container mx-auto px-4 text-center text-muted-foreground">
                    <p>{t('layout.footer')}</p>
                </div>
            </footer>
        </Providers>
        </body>
        </html>
    );
}