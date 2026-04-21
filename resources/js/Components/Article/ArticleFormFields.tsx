import MarkdownEditor from '@/Components/Article/MarkdownEditor';
import ImageUpload from '@/Components/Article/ImageUpload';

interface ArticleFormFieldsErrors {
    title?: string;
    excerpt?: string;
    body?: string;
    featured_image?: string;
}

interface ArticleFormFieldsProps {
    title: string;
    excerpt: string;
    body: string;
    featuredImage: File | null;
    existingImage: string | null;
    errors: ArticleFormFieldsErrors;
    onTitleChange: (value: string) => void;
    onExcerptChange: (value: string) => void;
    onBodyChange: (value: string) => void;
    onImageChange: (file: File | null) => void;
    onImageRemove?: () => void;
}

export default function ArticleFormFields({
    title,
    excerpt,
    body,
    featuredImage,
    existingImage,
    errors,
    onTitleChange,
    onExcerptChange,
    onBodyChange,
    onImageChange,
    onImageRemove,
}: ArticleFormFieldsProps) {
    return (
        <>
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
                            value={title}
                            onChange={(e) => onTitleChange(e.target.value)}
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
                            value={excerpt}
                            onChange={(e) => onExcerptChange(e.target.value)}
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
                        value={featuredImage}
                        existingImage={existingImage}
                        onChange={onImageChange}
                        onRemove={onImageRemove}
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
                    value={body}
                    onChange={onBodyChange}
                    error={errors.body}
                />
            </div>
        </>
    );
}
