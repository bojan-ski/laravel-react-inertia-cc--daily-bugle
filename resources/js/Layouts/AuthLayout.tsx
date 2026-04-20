import { type ReactNode } from 'react';
import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <Link href="/" className="block text-center mb-8">
                    <span className="text-xs uppercase tracking-widest text-ink-muted">
                        Est. 1930
                    </span>
                    <p className="font-serif-display text-xl sm:text-2xl font-black text-masthead leading-tight">
                        The Daily Bugle
                    </p>
                </Link>

                <div className="bg-cream-light border border-rule p-5 sm:p-8">
                    {children}
                </div>
            </div>
        </div>
    );
}
