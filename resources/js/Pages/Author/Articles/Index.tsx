import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { FileText, Calendar, Trash2 } from 'lucide-react';
import AuthorLayout from '@/Layouts/AuthorLayout';
import StatusBadge from '@/Components/Global/StatusBadge';
import ConfirmDialog from '@/Components/Article/ConfirmDialog';
import type { AuthorArticle } from '@/types/article';

interface AuthorArticlesProps {
    articles: AuthorArticle[];
}

export default function Index({ articles }: AuthorArticlesProps) {
    const [deletingArticle, setDeletingArticle] = useState<AuthorArticle | null>(null);
    const [processing, setProcessing] = useState(false);

    function handleDelete() {
        if (!deletingArticle) return;

        setProcessing(true);
        router.delete(`/author/articles/${deletingArticle.id}`, {
            onSuccess: () => setDeletingArticle(null),
            onFinish: () => setProcessing(false),
        });
    }

    return (
        <AuthorLayout>
            <Head title="My Articles" />
            {/* Section header */}
            <div className="text-center mb-8">
                <span className="text-xs uppercase tracking-widest text-ink-muted">
                    ── My Articles ──
                </span>
                <p className="text-sm text-ink-light mt-1">
                    {articles.length} {articles.length === 1 ? 'article' : 'articles'}
                </p>
            </div>

            {articles.length === 0 ? (
                /* Empty state */
                <div className="text-center py-16">
                    <FileText className="size-12 text-ink-muted mx-auto mb-4" />
                    <p className="font-serif-display text-lg text-ink mb-4">
                        You haven't written any articles yet.
                    </p>
                    <Link
                        href="/author/articles/create"
                        className="inline-block bg-masthead text-cream-light text-sm uppercase tracking-wide px-4 py-2 sm:px-6 sm:py-3 hover:opacity-90 transition"
                    >
                        Write Your First Article
                    </Link>
                </div>
            ) : (
                /* Article list */
                <div className="border-t border-rule">
                    {articles.map((article) => (
                        <div
                            key={article.id}
                            className="border-b border-rule py-4"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0 flex-1 flex items-start gap-3">
                                    {article.featuredImageThumbnail ? (
                                        <img
                                            src={article.featuredImageThumbnail}
                                            alt={article.title}
                                            className="w-12 h-12 object-cover rounded-sm shrink-0"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 bg-cream-dark flex items-center justify-center rounded-sm shrink-0">
                                            <FileText className="size-5 text-ink-muted" />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                    <Link
                                        href={`/author/articles/${article.id}/edit`}
                                        className="font-serif-display text-base sm:text-lg font-bold text-ink hover:text-highlight transition"
                                    >
                                        {article.title}
                                    </Link>

                                    {article.excerpt && (
                                        <p className="text-sm text-ink-light line-clamp-1 mt-1">
                                            {article.excerpt}
                                        </p>
                                    )}

                                    {article.status === 'rejected' && article.rejectionReason && (
                                        <p className="text-sm text-status-rejected italic mt-1">
                                            Reason: {article.rejectionReason}
                                        </p>
                                    )}

                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="flex items-center gap-1 text-xs uppercase tracking-widest text-ink-muted">
                                            <Calendar className="size-3" />
                                            Created: {article.createdAt}
                                        </span>
                                        {article.publishedAt && (
                                            <span className="text-xs uppercase tracking-widest text-status-approved">
                                                Published: {article.publishedAt}
                                            </span>
                                        )}
                                    </div>
                                    </div>
                                </div>

                                <div className="shrink-0 flex items-center gap-3">
                                    <StatusBadge status={article.status} />
                                    <button
                                        type="button"
                                        onClick={() => setDeletingArticle(article)}
                                        className="text-ink-muted hover:text-status-rejected transition"
                                        title="Delete article"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <ConfirmDialog
                open={deletingArticle !== null}
                onClose={() => setDeletingArticle(null)}
                onConfirm={handleDelete}
                title="Delete Article"
                message={`Are you sure you want to delete "${deletingArticle?.title}"? This action cannot be undone.`}
                confirmLabel="DELETE"
                processing={processing}
            />
        </AuthorLayout>
    );
}
