import { Head, useForm } from '@inertiajs/react';
import AuthorLayout from '@/Layouts/AuthorLayout';
import ArticleFormFields from '@/Components/Article/ArticleFormFields';
import PageHeader from '@/Components/Global/PageHeader';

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

            <PageHeader label="Write New Article" />

            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <ArticleFormFields
                    title={data.title}
                    excerpt={data.excerpt}
                    body={data.body}
                    featuredImage={data.featured_image}
                    existingImage={null}
                    errors={errors}
                    onTitleChange={(value) => setData('title', value)}
                    onExcerptChange={(value) => setData('excerpt', value)}
                    onBodyChange={(value) => setData('body', value)}
                    onImageChange={(file) => setData('featured_image', file)}
                />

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
