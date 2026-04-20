import { type ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { FileText, PenLine } from 'lucide-react';
import GuestLayout from '@/Layouts/GuestLayout';

interface AuthorLayoutProps {
    children: ReactNode;
}

const navLinks = [
    { href: '/author/articles', label: 'My Articles', icon: FileText },
    { href: '/author/articles/create', label: 'Write New', icon: PenLine },
];

export default function AuthorLayout({ children }: AuthorLayoutProps) {
    const { url } = usePage();

    return (
        <GuestLayout>
            <div className="max-w-7xl mx-auto px-4 py-8 w-full">
                {/* Mobile: horizontal nav */}
                <div className="md:hidden mb-6">
                    <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-3">
                        Author
                    </h2>
                    <div className="flex gap-4">
                        {navLinks.map(({ href, label, icon: Icon }) => {
                            const isActive = url.startsWith(href) && (href !== '/author/articles' || url === '/author/articles');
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
                            Author
                        </h2>
                        <nav className="flex flex-col gap-3">
                            {navLinks.map(({ href, label, icon: Icon }) => {
                                const isActive = url.startsWith(href) && (href !== '/author/articles' || url === '/author/articles');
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
