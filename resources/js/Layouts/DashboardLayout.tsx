import { type ComponentType, type ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

interface DashboardNavLink {
    href: string;
    label: string;
    icon: ComponentType<{ className?: string }>;
}

interface DashboardLayoutProps {
    roleLabel: string;
    navLinks: DashboardNavLink[];
    homeHref: string;
    children: ReactNode;
}

export default function DashboardLayout({ roleLabel, navLinks, homeHref, children }: DashboardLayoutProps) {
    const { url } = usePage();

    const isLinkActive = (href: string) =>
        url.startsWith(href) && (href !== homeHref || url === homeHref);

    return (
        <GuestLayout>
            <div className="max-w-7xl mx-auto px-4 py-8 w-full">
                {/* Mobile: horizontal nav */}
                <div className="md:hidden mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-3">
                        {roleLabel}
                    </h2>
                    <div className="flex gap-4">
                        {navLinks.map(({ href, label, icon: Icon }) => {
                            const isActive = isLinkActive(href);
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
                            {roleLabel}
                        </h2>
                        <nav className="flex flex-col gap-3">
                            {navLinks.map(({ href, label, icon: Icon }) => {
                                const isActive = isLinkActive(href);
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
