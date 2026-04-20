import { Head, Link, useForm } from '@inertiajs/react';
import AuthorLayout from '@/Layouts/AuthorLayout';
import MarkdownEditor from '@/Components/Article/MarkdownEditor';
import ImageUpload from '@/Components/Article/ImageUpload';
import type { EditArticle } from '@/types/article';

interface EditArticleProps {
    article: EditArticle;
}

export default function Edit({ article }: EditArticleProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: article.title,
        excerpt: article.excerpt || '',
        body: article.body,
        featured_image: null as File | null,
        remove_featured_image: false,
        resubmit: false,
        _method: 'put',
    });

    function handleSubmit(resubmit: boolean = false) {
        data.resubmit = resubmit;
        post(`/author/articles/${article.id}`, {
            forceFormData: true,
        });
    }

    function handleRemoveImage() {
        setData('remove_featured_image', true);
    }

    const isDraft = article.status === 'draft';
    const isRejected = article.status === 'rejected';
    const isPending = article.status === 'pending';
    const showDraftAndSubmit = isDraft || isRejected;

    return (
        <AuthorLayout>
            <Head title="Edit Article" />

            <div className="flex items-center gap-3 mb-8">
                <div className="h-px bg-rule flex-1" />
                <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                    Edit Article
                </h1>
                <div className="h-px bg-rule flex-1" />
            </div>

            {isPending && (
                <div className="border border-status-pending p-6 text-center">
                    <p className="text-ink font-serif text-base sm:text-lg mb-2">
                        This article is currently under review and cannot be edited.
                    </p>
                    <p className="text-ink-muted text-sm mb-4">
                        You'll be notified when it's approved or rejected.
                    </p>
                    <Link
                        href="/author/articles"
                        className="text-highlight text-sm uppercase tracking-wide hover:underline"
                    >
                        &larr; Back to My Articles
                    </Link>
                </div>
            )}

            {!isPending && isRejected && article.rejectionReason && (
                <div className="border border-status-rejected p-4 text-sm mb-6">
                    <p className="text-xs uppercase tracking-widest text-status-rejected mb-1">
                        Rejection Reason
                    </p>
                    <p className="text-ink-light italic">{article.rejectionReason}</p>
                </div>
            )}

            {!isPending && (
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:items-stretch">
                        {/* Left: Title + Excerpt */}
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="title" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                    Title
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="bg-cream border border-rule text-ink px-4 py-2.5 w-full focus:border-ink-muted focus:outline-none font-serif text-base sm:text-lg"
                                    placeholder="Article title..."
                                    autoFocus
                                />
                                {errors.title && (
                                    <p className="text-status-rejected text-sm mt-1">{errors.title}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="excerpt" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                    Excerpt
                                </label>
                                <textarea
                                    id="excerpt"
                                    value={data.excerpt}
                                    onChange={(e) => setData('excerpt', e.target.value)}
                                    rows={5}
                                    className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none resize-none"
                                    placeholder="Brief summary (optional)..."
                                />
                                {errors.excerpt && (
                                    <p className="text-status-rejected text-sm mt-1">{errors.excerpt}</p>
                                )}
                            </div>
                        </div>

                        {/* Right: Featured Image */}
                        <div className="flex flex-col">
                            <label className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Featured Image
                            </label>
                            <ImageUpload
                                value={data.featured_image}
                                existingImage={data.remove_featured_image ? null : article.featuredImage}
                                onChange={(file) => {
                                    setData('featured_image', file);
                                    if (file) {
                                        setData('remove_featured_image', false);
                                    }
                                }}
                                onRemove={handleRemoveImage}
                                error={errors.featured_image}
                                fillHeight
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                            Body
                        </label>
                        <MarkdownEditor
                            value={data.body}
                            onChange={(value) => setData('body', value)}
                            error={errors.body}
                        />
                    </div>

                    <div className="flex gap-4 pt-2">
                        {showDraftAndSubmit ? (
                            <>
                                <button
                                    type="button"
                                    onClick={() => handleSubmit(false)}
                                    disabled={processing}
                                    className="border border-ink text-ink uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-3 hover:bg-cream-dark transition disabled:opacity-50"
                                >
                                    {processing && !data.resubmit ? 'Saving...' : 'Save Draft'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSubmit(true)}
                                    disabled={processing}
                                    className="bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
                                >
                                    {processing && data.resubmit
                                        ? 'Submitting...'
                                        : isRejected
                                            ? 'Resubmit for Approval'
                                            : 'Submit for Approval'}
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                onClick={() => handleSubmit(false)}
                                disabled={processing}
                                className="bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update'}
                            </button>
                        )}
                    </div>
                </form>
            )}
        </AuthorLayout>
    );
}
