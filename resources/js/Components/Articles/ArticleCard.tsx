import { Link } from '@inertiajs/react';
import { User, Calendar } from 'lucide-react';
import type { Article } from '@/types/article';

export default function ArticleCard({ title, excerpt, author, date, slug, featuredImageThumbnail }: Article) {
    return (
        <div className="bg-cream-light border border-rule hover:border-ink-muted transition">
            {featuredImageThumbnail && (
                <div className="overflow-hidden">
                    <img
                        src={featuredImageThumbnail}
                        alt={title}
                        loading="lazy"
                        className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                </div>
            )}

            <div className="p-6">
                <h3 className="font-serif-display text-lg sm:text-xl font-bold text-ink leading-snug">
                    <Link href={`/articles/${slug}`} className="hover:text-highlight transition">
                        {title}
                    </Link>
                </h3>

                <p className="font-serif-body text-ink-light text-sm leading-relaxed mt-3 line-clamp-3">
                    {excerpt}
                </p>

                <div className="border-t border-rule mt-4 pt-4 flex items-center gap-4 text-xs uppercase tracking-widest text-ink-muted">
                    <span className="flex items-center gap-1.5">
                        <User className="size-3.5" />
                        {author}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar className="size-3.5" />
                        {date}
                    </span>
                </div>
            </div>
        </div>
    );
}
