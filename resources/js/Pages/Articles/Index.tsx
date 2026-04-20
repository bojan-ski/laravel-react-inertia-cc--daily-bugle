import { useState, useEffect, useRef, useCallback } from 'react';
import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import GuestLayout from '@/Layouts/GuestLayout';
import ArticleCard from '@/Components/Articles/ArticleCard';
import Pagination from '@/Components/Articles/Pagination';
import type { Article } from '@/types/article';
import type { PaginationLink } from '@/types/pagination';

interface ArticlesIndexProps {
    articles: {
        data: Article[];
        links: PaginationLink[];
    };
    filters: {
        search: string | null;
        sort: string | null;
    };
}

export default function Index({ articles, filters }: ArticlesIndexProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const isInitialRender = useRef(true);

    const performSearch = useCallback((searchValue: string, sortValue: string | null) => {
        router.get('/articles', {
            ...(searchValue !== '' && { search: searchValue }),
            ...(sortValue && sortValue !== 'newest' && { sort: sortValue }),
        }, {
            preserveState: true,
            replace: true,
        });
    }, []);

    useEffect(() => {
        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            performSearch(search, filters.sort);
        }, 300);

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [search, filters.sort, performSearch]);

    function handleSortChange(sort: string) {
        router.get('/articles', {
            ...(search !== '' && { search }),
            ...(sort !== 'newest' && { sort }),
        }, {
            preserveState: true,
            replace: true,
        });
    }

    return (
        <GuestLayout>
            <Head title="All Articles" />
            <section className="py-8 md:py-16">
                <div className="max-w-7xl mx-auto px-4">
                    {/* Section header */}
                    <div className="text-center">
                        <div className="flex items-center gap-4 max-w-xs mx-auto">
                            <div className="flex-1 border-t border-rule" />
                            <span className="text-sm uppercase tracking-widest text-ink-muted">
                                All Articles
                            </span>
                            <div className="flex-1 border-t border-rule" />
                        </div>
                        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-ink mt-4">
                            The Full Archive
                        </h2>
                    </div>

                    {/* Search and sort bar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-8">
                        <div className="relative max-w-sm w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-muted" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search articles..."
                                className="w-full bg-cream-light border border-rule text-ink pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-ink-muted"
                            />
                        </div>

                        <select
                            value={filters.sort ?? 'newest'}
                            onChange={(e) => handleSortChange(e.target.value)}
                            className="bg-cream-light border border-rule text-ink px-4 py-2.5 text-sm focus:outline-none focus:border-ink-muted"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>
                    </div>

                    {/* Article grid or empty state */}
                    {articles.data.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                            {articles.data.map((article) => (
                                <ArticleCard key={article.slug} {...article} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-ink-muted font-serif-body text-base sm:text-lg">
                                No articles found.
                            </p>
                            {filters.search && (
                                <p className="text-ink-muted font-serif-body text-sm mt-2">
                                    Try a different search term.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Pagination */}
                    <div className="mt-10">
                        <Pagination links={articles.links} />
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
}
