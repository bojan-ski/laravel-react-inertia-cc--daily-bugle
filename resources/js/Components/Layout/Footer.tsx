import { Link, usePage } from '@inertiajs/react';
import { Newspaper } from 'lucide-react';
import SectionDivider from '@/Components/Global/SectionDivider';
import type { SharedProps } from '@/types/shared';

export default function Footer() {
    const { auth } = usePage<SharedProps>().props;
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-cream-dark border-t border-rule">
            <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                {/* Two-column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Column 1 — Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Newspaper className="size-5 text-masthead" />
                            <span className="font-serif-display text-xl font-black text-masthead">
                                The Daily Bugle
                            </span>
                        </div>
                        <p className="font-serif-body text-ink-light text-sm leading-relaxed">
                            Serving our community with integrity and dedication since
                            1930. We believe in the power of informed citizens and the
                            importance of trustworthy journalism.
                        </p>
                        <p className="text-xs uppercase tracking-widest text-ink-muted mt-4">
                            "Truth Above All"
                        </p>
                    </div>

                    {/* Column 2 — Quick Links & Account */}
                    <div className="grid grid-cols-2 gap-8">
                        {/* Quick Links */}
                        <div>
                            <h3 className="text-sm uppercase tracking-widest text-ink font-medium mb-4">
                                Quick Links
                            </h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link
                                        href="/articles"
                                        className="text-ink-light hover:text-ink text-sm transition"
                                    >
                                        All Articles
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/about"
                                        className="text-ink-light hover:text-ink text-sm transition"
                                    >
                                        About Us
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Account */}
                        <div>
                            <h3 className="text-sm uppercase tracking-widest text-ink font-medium mb-4">
                                Account
                            </h3>
                            <ul className="space-y-2">
                                {auth.user ? (
                                    <>
                                        <li>
                                            <Link
                                                href="/bookmarks"
                                                className="text-ink-light hover:text-ink text-sm transition"
                                            >
                                                My Bookmarks
                                            </Link>
                                        </li>
                                        {auth.user.role === 'admin' && (
                                            <>
                                                <li>
                                                    <Link
                                                        href="/admin"
                                                        className="text-ink-light hover:text-ink text-sm transition"
                                                    >
                                                        Dashboard
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/admin/articles/pending"
                                                        className="text-ink-light hover:text-ink text-sm transition"
                                                    >
                                                        Pending Articles
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/admin/authors"
                                                        className="text-ink-light hover:text-ink text-sm transition"
                                                    >
                                                        Authors
                                                    </Link>
                                                </li>
                                            </>
                                        )}
                                        {auth.user.role === 'author' && (
                                            <>
                                                <li>
                                                    <Link
                                                        href="/author/articles"
                                                        className="text-ink-light hover:text-ink text-sm transition"
                                                    >
                                                        My Articles
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/author/articles/create"
                                                        className="text-ink-light hover:text-ink text-sm transition"
                                                    >
                                                        Write New
                                                    </Link>
                                                </li>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <Link
                                                href="/login"
                                                className="text-ink-light hover:text-ink text-sm transition"
                                            >
                                                Sign In
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href="/register"
                                                className="text-ink-light hover:text-ink text-sm transition"
                                            >
                                                Create Account
                                            </Link>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Diamond divider */}
                <SectionDivider className="my-8" />

                {/* Copyright bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs uppercase tracking-widest text-ink-muted">
                    <span>
                        &copy; {currentYear} The Daily Bugle. All Rights Reserved. code BPdevelopment
                    </span>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy-policy" className="hover:text-ink transition">
                            Privacy Policy
                        </Link>
                        <Link href="/terms-of-service" className="hover:text-ink transition">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
