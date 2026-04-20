import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { Menu, X, Bookmark, User, LogOut, Newspaper, Info, LayoutDashboard } from 'lucide-react';
import type { SharedProps } from '@/types/shared';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { auth } = usePage<SharedProps>().props;

    const closeMenu = () => setIsOpen(false);

    const handleLogout = () => {
        router.post('/logout');
    };

    const dashboardPath = auth.user?.role === 'admin'
        ? '/admin'
        : auth.user?.role === 'author'
            ? '/author/articles'
            : null;

    return (
        <nav className="bg-cream-light border-b border-rule">
            <div className="max-w-7xl mx-auto px-4">
                {/* Desktop navbar */}
                <div className="hidden md:flex items-center justify-between py-4">
                    {/* Left links */}
                    <div className="flex items-center gap-8">
                        <Link
                            href="/articles"
                            className="flex items-center gap-1.5 text-sm uppercase tracking-widest text-ink-light hover:text-ink transition"
                        >
                            <Newspaper className="size-4" />
                            All Articles
                        </Link>
                        <Link
                            href="/about"
                            className="flex items-center gap-1.5 text-sm uppercase tracking-widest text-ink-light hover:text-ink transition"
                        >
                            <Info className="size-4" />
                            About
                        </Link>
                    </div>

                    {/* Center masthead */}
                    <Link href="/" className="text-center block">
                        <span className="text-xs uppercase tracking-widest text-ink-muted">
                            Est. 1930
                        </span>
                        <p className="font-serif-display text-3xl font-black text-masthead leading-tight">
                            The Daily Bugle
                        </p>
                        <span className="text-xs uppercase tracking-widest text-ink-muted">
                            Truth &bull; Integrity &bull; Excellence
                        </span>
                    </Link>

                    {/* Right links */}
                    <div className="flex items-center gap-6">
                        {auth.user && (
                            <Link
                                href="/bookmarks"
                                className="flex items-center gap-1.5 text-sm uppercase tracking-widest text-ink-light hover:text-ink transition"
                            >
                                <Bookmark className="size-4" />
                                Bookmarks
                            </Link>
                        )}
                        {auth.user ? (
                            <div className="flex items-center gap-4">
                                {dashboardPath ? (
                                    <Link
                                        href={dashboardPath}
                                        className="flex items-center gap-1.5 text-sm uppercase tracking-wide text-ink hover:text-highlight transition"
                                    >
                                        <LayoutDashboard className="size-4" />
                                        {auth.user.name}
                                    </Link>
                                ) : (
                                    <span className="text-sm uppercase tracking-wide text-ink">
                                        {auth.user.name}
                                    </span>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-1.5 border border-ink text-ink text-sm uppercase tracking-wide px-3 py-1 sm:px-4 sm:py-1.5 hover:bg-ink hover:text-cream-light transition"
                                >
                                    <LogOut className="size-4" />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="flex items-center gap-1.5 border border-ink text-ink text-sm uppercase tracking-wide px-3 py-1 sm:px-4 sm:py-1.5 hover:bg-ink hover:text-cream-light transition"
                            >
                                <User className="size-4" />
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile navbar */}
                <div className="flex md:hidden items-center justify-between py-3">
                    {/* Mobile masthead */}
                    <Link href="/" className="text-center flex-1">
                        <span className="text-xs uppercase tracking-widest text-ink-muted leading-none">
                            Est. 1930
                        </span>
                        <p className="font-serif-display text-xl font-black text-masthead leading-tight">
                            The Daily Bugle
                        </p>
                        <span className="text-[10px] uppercase tracking-widest text-ink-muted leading-none">
                            Truth &bull; Integrity &bull; Excellence
                        </span>
                    </Link>

                    {/* Hamburger button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-ink p-1"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu dropdown */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 border-t border-rule' : 'max-h-0'} bg-cream-light`}>
                    <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
                        <Link
                            href="/articles"
                            onClick={closeMenu}
                            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-ink-light hover:text-ink transition"
                        >
                            <Newspaper className="size-4" />
                            All Articles
                        </Link>
                        <Link
                            href="/about"
                            onClick={closeMenu}
                            className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-ink-light hover:text-ink transition"
                        >
                            <Info className="size-4" />
                            About
                        </Link>
                        {auth.user && (
                            <Link
                                href="/bookmarks"
                                onClick={closeMenu}
                                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-ink-light hover:text-ink transition"
                            >
                                <Bookmark className="size-4" />
                                Bookmarks
                            </Link>
                        )}
                        {auth.user && dashboardPath && (
                            <Link
                                href={dashboardPath}
                                onClick={closeMenu}
                                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-ink-light hover:text-ink transition"
                            >
                                <LayoutDashboard className="size-4" />
                                Dashboard
                            </Link>
                        )}
                        {auth.user ? (
                            <>
                                <span className="text-xs uppercase tracking-wide text-ink">
                                    {auth.user.name}
                                </span>
                                <button
                                    onClick={() => { handleLogout(); closeMenu(); }}
                                    className="flex items-center gap-1.5 border border-ink text-ink text-xs uppercase tracking-wide px-3 py-1 hover:bg-ink hover:text-cream-light transition w-fit"
                                >
                                    <LogOut className="size-4" />
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                onClick={closeMenu}
                                className="flex items-center gap-1.5 border border-ink text-ink text-xs uppercase tracking-wide px-3 py-1 hover:bg-ink hover:text-cream-light transition w-fit"
                            >
                                <User className="size-4" />
                                Sign In
                            </Link>
                        )}
                    </div>
            </div>
        </nav>
    );
}
