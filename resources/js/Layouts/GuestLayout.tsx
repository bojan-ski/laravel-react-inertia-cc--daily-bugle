import { type ReactNode } from 'react';

interface GuestLayoutProps {
    children: ReactNode;
}

export default function GuestLayout({ children }: GuestLayoutProps) {
    return (
        <div className="min-h-screen bg-cream flex flex-col">
            <header className="border-b border-rule py-4 text-center font-serif-display text-ink">
                Navbar
            </header>

            <main className="flex-1">
                {children}
            </main>

            <footer className="border-t border-rule py-4 text-center font-serif-body text-ink-muted">
                Footer
            </footer>
        </div>
    );
}
