import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Users, Plus, ShieldOff, ShieldCheck, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatusBadge from '@/Components/Global/StatusBadge';
import ConfirmDialog from '@/Components/Article/ConfirmDialog';
import { type Author } from '@/types/admin';

interface AuthorsIndexProps {
    authors: Author[];
}

export default function Index({ authors }: AuthorsIndexProps) {
    const [suspendingAuthor, setSuspendingAuthor] = useState<Author | null>(null);
    const [deletingAuthor, setDeletingAuthor] = useState<Author | null>(null);
    const [processing, setProcessing] = useState(false);

    function handleSuspend() {
        if (!suspendingAuthor) return;
        setProcessing(true);
        router.post(`/admin/authors/${suspendingAuthor.id}/suspend`, {}, {
            preserveScroll: true,
            onFinish: () => {
                setProcessing(false);
                setSuspendingAuthor(null);
            },
        });
    }

    function handleUnsuspend(author: Author) {
        router.post(`/admin/authors/${author.id}/unsuspend`, {}, {
            preserveScroll: true,
        });
    }

    function handleDelete() {
        if (!deletingAuthor) return;
        setProcessing(true);
        router.delete(`/admin/authors/${deletingAuthor.id}`, {
            onFinish: () => {
                setProcessing(false);
                setDeletingAuthor(null);
            },
        });
    }

    return (
        <AdminLayout>
            <Head title="Author Management" />
            <div>
                {/* Page header */}
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3 flex-1">
                        <span className="flex-1 border-t border-rule" />
                        <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                            Author Management
                        </h1>
                        <span className="flex-1 border-t border-rule" />
                    </div>
                </div>
                <div className="flex items-center justify-between mb-8">
                    <p className="text-sm text-ink-light">
                        {authors.length} {authors.length === 1 ? 'author' : 'authors'}
                    </p>
                    <Link
                        href="/admin/authors/create"
                        className="bg-masthead text-cream-light uppercase tracking-wide text-xs font-medium px-3 py-1.5 sm:px-5 sm:py-2 hover:opacity-90 transition inline-flex items-center gap-2"
                    >
                        <Plus className="size-4" />
                        New Author
                    </Link>
                </div>

                {authors.length > 0 ? (
                    <div className="border-t border-rule">
                        {authors.map((author) => (
                            <div key={author.id} className="border-b border-rule py-5">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0">
                                        <h2 className="font-serif-display text-base sm:text-lg font-bold text-ink">
                                            {author.name}
                                        </h2>
                                        <p className="text-sm text-ink-light">
                                            {author.email}
                                        </p>
                                        <p className="text-xs uppercase tracking-widest text-ink-muted mt-2">
                                            {author.articlesCount} {author.articlesCount === 1 ? 'article' : 'articles'} · Member since {author.createdAt}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        {author.status === 'active' ? (
                                            <button
                                                type="button"
                                                onClick={() => setSuspendingAuthor(author)}
                                                className="text-ink-muted hover:text-status-rejected text-xs uppercase tracking-wide inline-flex items-center gap-1 transition"
                                            >
                                                <ShieldOff className="size-4" />
                                                Suspend
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => handleUnsuspend(author)}
                                                className="text-ink-muted hover:text-status-approved text-xs uppercase tracking-wide inline-flex items-center gap-1 transition"
                                            >
                                                <ShieldCheck className="size-4" />
                                                Unsuspend
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setDeletingAuthor(author)}
                                            className="text-ink-muted hover:text-status-rejected transition"
                                            title="Delete author"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                        <StatusBadge status={author.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <Users className="size-12 text-ink-muted mx-auto mb-4" />
                        <p className="text-ink-muted">No author accounts yet.</p>
                        <Link
                            href="/admin/authors/create"
                            className="text-highlight text-sm mt-2 inline-block hover:underline"
                        >
                            Create one
                        </Link>
                    </div>
                )}
            </div>

            <ConfirmDialog
                open={suspendingAuthor !== null}
                onClose={() => setSuspendingAuthor(null)}
                onConfirm={handleSuspend}
                title="Suspend Author"
                message={`Are you sure you want to suspend ${suspendingAuthor?.name}? They will no longer be able to sign in. A notification email will be sent.`}
                confirmLabel="SUSPEND"
                processing={processing}
            />

            <ConfirmDialog
                open={deletingAuthor !== null}
                onClose={() => setDeletingAuthor(null)}
                onConfirm={handleDelete}
                title="Delete Author Account"
                message={`Are you sure you want to permanently delete ${deletingAuthor?.name}'s account? This will also delete all ${deletingAuthor?.articlesCount} of their articles. This action cannot be undone.`}
                confirmLabel="DELETE PERMANENTLY"
                processing={processing}
            />
        </AdminLayout>
    );
}
