import { Link, usePage } from '@inertiajs/react';
import { Newspaper } from 'lucide-react';
import SectionDivider from '@/Components/Global/SectionDivider';
import type { SharedProps } from '@/types/shared';

export default function HeroSection() {
    const { auth } = usePage<SharedProps>().props;
    const today = new Date()
        .toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        })
        .toUpperCase();

    return (
        <section className="bg-cream-light py-8 md:py-16">
            <div className="max-w-7xl mx-auto px-4">
                {/* Date line */}
                <div className="flex items-center gap-4 mb-6 md:mb-12">
                    <div className="flex-1 border-t border-rule" />
                    <span className="text-sm uppercase tracking-widest text-ink-muted">
                        {today}
                    </span>
                    <div className="flex-1 border-t border-rule" />
                </div>

                {/* Two-column layout */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-12 items-start">
                    {/* Left column */}
                    <div className="md:col-span-3">
                        <div className="flex items-center gap-2 text-highlight text-sm uppercase tracking-widest font-medium">
                            <Newspaper className="size-4" />
                            Since 1930
                        </div>

                        <h1 className="font-serif-display text-3xl md:text-5xl font-bold text-ink leading-tight mt-4">
                            Your Trusted Source for News That Matters
                        </h1>

                        <p className="font-serif-body text-ink-light text-base sm:text-lg leading-relaxed mt-6 max-w-xl">
                            For nearly a century, The Daily Bugle has delivered honest,
                            compelling journalism to readers across the nation. We believe
                            in the power of truth and the importance of keeping our
                            community informed.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 mt-6 md:mt-8">
                            <Link
                                href="/articles"
                                className="bg-masthead text-cream-light uppercase tracking-wide text-sm font-medium px-4 py-2 sm:px-6 sm:py-3 hover:bg-highlight transition text-center"
                            >
                                Browse Articles
                            </Link>
                            {!auth.user && (
                                <Link
                                    href="/register"
                                    className="border border-ink text-ink uppercase tracking-wide text-sm font-medium px-4 py-2 sm:px-6 sm:py-3 hover:bg-ink hover:text-cream-light transition text-center"
                                >
                                    Create Account
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Right column — Quote card */}
                    <div className="md:col-span-2 border border-rule p-8 md:p-10">
                        <p className="font-serif-display text-lg md:text-2xl italic text-ink leading-relaxed">
                            &ldquo;A free press is the unsleeping guardian of every other right.&rdquo;
                        </p>
                        <p className="text-sm uppercase tracking-widest text-ink-muted mt-6 text-center">
                            &mdash; Thomas Jefferson
                        </p>
                    </div>
                </div>

                <SectionDivider className="mt-16" />
            </div>
        </section>
    );
}
