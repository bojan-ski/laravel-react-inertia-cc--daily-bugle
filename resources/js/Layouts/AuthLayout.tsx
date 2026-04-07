import { type ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import FlashMessage from '@/Components/FlashMessage';

interface AuthLayoutProps {
    children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-4">
            <FlashMessage />
            <div className="w-full max-w-md">
                <Link href="/" className="block text-center mb-8">
                    <span className="text-xs uppercase tracking-widest text-ink-muted">
                        Est. 1930
                    </span>
                    <p className="font-serif-display text-2xl font-black text-masthead leading-tight">
                        The Daily Bugle
                    </p>
                </Link>

                <div className="bg-cream-light border border-rule p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
