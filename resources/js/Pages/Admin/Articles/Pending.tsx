import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import RejectArticleDialog from '@/Components/Admin/RejectArticleDialog';
import { type PendingArticle } from '@/types/admin';

interface PendingArticlesProps {
    articles: PendingArticle[];
}

export default function Pending({ articles }: PendingArticlesProps) {
    const [rejectingArticle, setRejectingArticle] = useState<PendingArticle | null>(null);

    function handleApprove(articleId: number) {
        router.post(`/admin/articles/${articleId}/approve`, {}, { preserveScroll: true });
    }

    return (
        <AdminLayout>
            <Head title="Pending Articles" />
            <div>
                {/* Page header */}
                <div className="flex items-center gap-3 mb-2">
                    <span className="flex-1 border-t border-rule" />
                    <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                        Pending Articles
                    </h1>
                    <span className="flex-1 border-t border-rule" />
                </div>
                <p className="text-sm text-ink-light text-center mb-8">
                    Articles Awaiting Review ({articles.length})
                </p>

                {articles.length > 0 ? (
                    <div className="border-t border-rule">
                        {articles.map((article) => (
                            <div key={article.id} className="border-b border-rule py-6">
                                <div className="flex items-start gap-4">
                                    {article.featuredImageThumbnail && (
                                        <img
                                            src={article.featuredImageThumbnail}
                                            alt={article.title}
                                            className="w-24 h-24 object-cover rounded-sm shrink-0"
                                        />
                                    )}
                                    <div className="min-w-0 flex-1">
                                <h2 className="font-serif-display text-lg sm:text-xl font-bold text-ink">
                                    {article.title}
                                </h2>
                                {article.excerpt && (
                                    <p className="text-sm text-ink-light mt-2 line-clamp-2">
                                        {article.excerpt}
                                    </p>
                                )}
                                <p className="text-xs uppercase tracking-widest text-ink-muted mt-3">
                                    By: {article.author} · Submitted: {article.createdAt}
                                </p>
                                <div className="flex justify-end gap-3 mt-4">
                                    <button
                                        type="button"
                                        onClick={() => handleApprove(article.id)}
                                        className="bg-status-approved text-cream-light uppercase tracking-wide text-xs font-medium px-3 py-1.5 sm:px-5 sm:py-2 hover:opacity-90 transition"
                                    >
                                        APPROVE
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRejectingArticle(article)}
                                        className="border border-status-rejected text-status-rejected uppercase tracking-wide text-xs font-medium px-3 py-1.5 sm:px-5 sm:py-2 hover:bg-status-rejected hover:text-cream-light transition"
                                    >
                                        REJECT
                                    </button>
                                </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <CheckCircle className="size-12 text-ink-muted mx-auto mb-4" />
                        <p className="text-ink-muted">No articles pending review.</p>
                        <p className="text-ink-muted text-sm mt-1">All caught up!</p>
                    </div>
                )}
            </div>

            {rejectingArticle && (
                <RejectArticleDialog
                    open={!!rejectingArticle}
                    onClose={() => setRejectingArticle(null)}
                    articleId={rejectingArticle.id}
                    articleTitle={rejectingArticle.title}
                />
            )}
        </AdminLayout>
    );
}
