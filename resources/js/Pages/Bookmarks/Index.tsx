import { Head } from '@inertiajs/react';
import { BookmarkX } from 'lucide-react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionDivider from '@/Components/Global/SectionDivider';
import ArticleCard from '@/Components/Articles/ArticleCard';
import type { Article } from '@/types/article';

interface BookmarksIndexProps {
    bookmarks: Article[];
}

export default function Index({ bookmarks }: BookmarksIndexProps) {
    return (
        <GuestLayout>
            <Head title="My Bookmarks" />
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="text-center mb-10">
                    <h1 className="text-sm uppercase tracking-widest text-ink-muted">
                        &mdash;&mdash; My Bookmarks &mdash;&mdash;
                    </h1>
                    <p className="font-serif-display text-2xl font-bold text-ink mt-2">
                        Saved for Later
                    </p>
                </div>

                {bookmarks.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {bookmarks.map((article) => (
                            <ArticleCard key={article.slug} {...article} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <BookmarkX className="size-12 text-ink-muted mx-auto mb-4" />
                        <p className="font-serif-body text-ink-light text-lg">
                            You haven't bookmarked any articles yet.
                        </p>
                    </div>
                )}

                <SectionDivider className="mt-12" />
            </div>
        </GuestLayout>
    );
}
