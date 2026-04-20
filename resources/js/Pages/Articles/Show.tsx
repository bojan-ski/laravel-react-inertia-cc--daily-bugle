import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, User, Calendar, Bookmark, BookmarkCheck } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionDivider from '@/Components/Global/SectionDivider';
import type { ArticleDetail } from '@/types/article';

interface ArticleShowProps {
    article: ArticleDetail;
    isBookmarked: boolean;
}

export default function Show({ article, isBookmarked }: ArticleShowProps) {
    return (
        <GuestLayout>
            <Head title={article.title} />
            <article className="max-w-3xl mx-auto px-4 py-6 md:py-12">
                <Link
                    href="/articles"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-ink-muted hover:text-ink transition"
                >
                    <ArrowLeft className="size-4" />
                    Back to Articles
                </Link>

                <SectionDivider className="my-8" />

                <h1 className="font-serif-display text-3xl md:text-4xl font-bold text-ink leading-tight">
                    {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-2 text-sm uppercase tracking-widest text-ink-muted mt-4">
                    <span className="flex items-center gap-1.5">
                        <User className="size-3.5" />
                        {article.author}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1.5">
                        <Calendar className="size-3.5" />
                        {article.date}
                    </span>
                    <span>·</span>
                    <button
                        onClick={() => router.post(`/articles/${article.slug}/bookmark`, {}, { preserveScroll: true })}
                        className={`flex items-center gap-1.5 transition ${
                            isBookmarked
                                ? 'text-highlight'
                                : 'text-ink-muted hover:text-ink'
                        }`}
                    >
                        {isBookmarked ? (
                            <>
                                <BookmarkCheck className="size-3.5" />
                                Bookmarked
                            </>
                        ) : (
                            <>
                                <Bookmark className="size-3.5" />
                                Bookmark
                            </>
                        )}
                    </button>
                </div>

                <div className="border-t border-rule my-8" />

                {article.featuredImage && (
                    <img
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full max-h-96 object-cover my-8"
                    />
                )}

                <div className="font-serif-body text-ink text-base sm:text-lg leading-relaxed prose-content">
                    <ReactMarkdown
                        components={{
                            h1: ({ children }) => (
                                <h1 className="font-serif-display text-ink text-2xl sm:text-3xl font-bold mt-8 mb-4">{children}</h1>
                            ),
                            h2: ({ children }) => (
                                <h2 className="font-serif-display text-ink text-xl sm:text-2xl font-bold mt-8 mb-3">{children}</h2>
                            ),
                            h3: ({ children }) => (
                                <h3 className="font-serif-display text-ink text-lg sm:text-xl font-bold mt-6 mb-2">{children}</h3>
                            ),
                            p: ({ children }) => (
                                <p className="mb-4">{children}</p>
                            ),
                            ul: ({ children }) => (
                                <ul className="list-disc pl-6 mb-4 space-y-1">{children}</ul>
                            ),
                            ol: ({ children }) => (
                                <ol className="list-decimal pl-6 mb-4 space-y-1">{children}</ol>
                            ),
                            blockquote: ({ children }) => (
                                <blockquote className="border-l-4 border-rule pl-4 italic text-ink-light my-4">{children}</blockquote>
                            ),
                            code: ({ children, className }) => {
                                const isBlock = className?.includes('language-');
                                if (isBlock) {
                                    return (
                                        <code className="block bg-cream-dark p-4 text-sm font-mono overflow-x-auto my-4 rounded-sm">
                                            {children}
                                        </code>
                                    );
                                }
                                return (
                                    <code className="bg-cream-dark px-1.5 py-0.5 text-sm font-mono rounded-sm">{children}</code>
                                );
                            },
                            pre: ({ children }) => (
                                <pre className="my-4">{children}</pre>
                            ),
                            a: ({ href, children }) => (
                                <a href={href} className="text-highlight underline hover:text-ink transition">{children}</a>
                            ),
                            hr: () => (
                                <hr className="border-t border-rule my-6" />
                            ),
                        }}
                    >
                        {article.body}
                    </ReactMarkdown>
                </div>

                <SectionDivider className="mt-12" />
            </article>
        </GuestLayout>
    );
}
