import { type ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Clock, Users } from 'lucide-react';
import GuestLayout from '@/Layouts/GuestLayout';

interface AdminLayoutProps {
    children: ReactNode;
}

const navLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/articles/pending', label: 'Pending Articles', icon: Clock },
    { href: '/admin/authors', label: 'Authors', icon: Users },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
    const { url } = usePage();

    return (
        <GuestLayout>
            <div className="max-w-7xl mx-auto px-4 py-8 w-full">
                {/* Mobile: horizontal nav */}
                <div className="md:hidden mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-3">
                        Admin
                    </h2>
                    <div className="flex gap-4">
                        {navLinks.map(({ href, label, icon: Icon }) => {
                            const isActive = url.startsWith(href) && (href !== '/admin' || url === '/admin');
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`flex items-center gap-1.5 text-xs sm:text-sm ${
                                        isActive
                                            ? 'text-ink font-medium border-b-2 border-masthead pb-1'
                                            : 'text-ink-light hover:text-ink'
                                    }`}
                                >
                                    <Icon className="size-4" />
                                    {label}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Desktop: sidebar */}
                    <aside className="hidden md:block w-56 shrink-0 border-r border-rule bg-cream-light min-h-[60vh] p-6">
                        <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-6">
                            Admin
                        </h2>
                        <nav className="flex flex-col gap-3">
                            {navLinks.map(({ href, label, icon: Icon }) => {
                                const isActive = url.startsWith(href) && (href !== '/admin' || url === '/admin');
                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        className={`flex items-center gap-2 text-sm ${
                                            isActive
                                                ? 'text-ink font-medium border-l-2 border-masthead pl-3'
                                                : 'text-ink-light hover:text-ink pl-5'
                                        }`}
                                    >
                                        <Icon className="size-4" />
                                        {label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </aside>

                    {/* Content area */}
                    <div className="flex-1 min-w-0">
                        {children}
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
