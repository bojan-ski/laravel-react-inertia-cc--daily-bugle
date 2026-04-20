import { Head, useForm } from '@inertiajs/react';
import AuthorLayout from '@/Layouts/AuthorLayout';
import MarkdownEditor from '@/Components/Article/MarkdownEditor';
import ImageUpload from '@/Components/Article/ImageUpload';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        excerpt: '',
        body: '',
        featured_image: null as File | null,
        submit_for_approval: false,
    });

    function handleSubmit(submitForApproval: boolean) {
        data.submit_for_approval = submitForApproval;
        post('/author/articles', {
            forceFormData: true,
        });
    }

    return (
        <AuthorLayout>
            <Head title="Write New Article" />

            <div className="flex items-center gap-3 mb-8">
                <div className="h-px bg-rule flex-1" />
                <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                    Write New Article
                </h1>
                <div className="h-px bg-rule flex-1" />
            </div>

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
                            existingImage={null}
                            onChange={(file) => setData('featured_image', file)}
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
                    <button
                        type="button"
                        onClick={() => handleSubmit(false)}
                        disabled={processing}
                        className="border border-ink text-ink uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-3 hover:bg-cream-dark transition disabled:opacity-50"
                    >
                        {processing && !data.submit_for_approval ? 'Saving...' : 'Save as Draft'}
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSubmit(true)}
                        disabled={processing}
                        className="bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
                    >
                        {processing && data.submit_for_approval ? 'Submitting...' : 'Submit for Approval'}
                    </button>
                </div>
            </form>
        </AuthorLayout>
    );
}
