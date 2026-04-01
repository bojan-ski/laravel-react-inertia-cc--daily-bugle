import { User, Calendar } from 'lucide-react';

interface ArticleCardProps {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
}

export default function ArticleCard({ title, excerpt, author, date }: ArticleCardProps) {
    return (
        <div className="bg-cream-light border border-rule p-6 hover:border-ink-muted transition">
            <h3 className="font-serif-display text-xl font-bold text-ink leading-snug">
                {title}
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
    );
}
