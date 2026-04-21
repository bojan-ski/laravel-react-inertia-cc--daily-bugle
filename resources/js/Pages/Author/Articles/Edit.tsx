import { Head, Link, useForm } from '@inertiajs/react';
import AuthorLayout from '@/Layouts/AuthorLayout';
import ArticleFormFields from '@/Components/Article/ArticleFormFields';
import PageHeader from '@/Components/Global/PageHeader';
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

            <PageHeader label="Edit Article" />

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
                    <ArticleFormFields
                        title={data.title}
                        excerpt={data.excerpt}
                        body={data.body}
                        featuredImage={data.featured_image}
                        existingImage={data.remove_featured_image ? null : article.featuredImage}
                        errors={errors}
                        onTitleChange={(value) => setData('title', value)}
                        onExcerptChange={(value) => setData('excerpt', value)}
                        onBodyChange={(value) => setData('body', value)}
                        onImageChange={(file) => {
                            setData('featured_image', file);
                            if (file) {
                                setData('remove_featured_image', false);
                            }
                        }}
                        onImageRemove={handleRemoveImage}
                    />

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
