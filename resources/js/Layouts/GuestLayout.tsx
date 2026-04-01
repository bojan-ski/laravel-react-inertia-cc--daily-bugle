import { type ReactNode } from 'react';
import Navbar from '@/Components/Navbar';

interface GuestLayoutProps {
    children: ReactNode;
}

export default function GuestLayout({ children }: GuestLayoutProps) {
    return (
        <div className="min-h-screen bg-cream flex flex-col">
            <Navbar />

            <main className="flex-1">
                {children}
            </main>

            <footer className="border-t border-rule py-4 text-center font-serif-body text-ink-muted">
                Footer
            </footer>
        </div>
    );
}
