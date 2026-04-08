import { Link } from '@inertiajs/react';
import { Users, Plus } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatusBadge from '@/Components/StatusBadge';
import { type Author } from '@/types/admin';

interface AuthorsIndexProps {
    authors: Author[];
}

export default function Index({ authors }: AuthorsIndexProps) {
    return (
        <AdminLayout>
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
                        className="bg-masthead text-cream-light uppercase tracking-wide text-xs font-medium px-5 py-2 hover:opacity-90 transition inline-flex items-center gap-2"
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
                                        <h2 className="font-serif-display text-lg font-bold text-ink">
                                            {author.name}
                                        </h2>
                                        <p className="text-sm text-ink-light">
                                            {author.email}
                                        </p>
                                        <p className="text-xs uppercase tracking-widest text-ink-muted mt-2">
                                            {author.articlesCount} {author.articlesCount === 1 ? 'article' : 'articles'} · Member since {author.createdAt}
                                        </p>
                                    </div>
                                    <div className="shrink-0">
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
        </AdminLayout>
    );
}
