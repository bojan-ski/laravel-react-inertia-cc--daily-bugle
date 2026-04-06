import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import ArticleCard from '@/Components/Home/ArticleCard';

interface Article {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
}

interface LatestHeadlinesProps {
    articles: Article[];
}

export default function LatestHeadlines({ articles }: LatestHeadlinesProps) {
    return (
        <section className="py-16">
            <div className="max-w-7xl mx-auto px-4">
                {/* Section header */}
                <div className="text-center">
                    <div className="flex items-center gap-4 max-w-xs mx-auto">
                        <div className="flex-1 border-t border-rule" />
                        <span className="text-sm uppercase tracking-widest text-ink-muted">
                            Latest Headlines
                        </span>
                        <div className="flex-1 border-t border-rule" />
                    </div>
                    <h2 className="font-serif-display text-3xl font-bold text-ink mt-4">
                        Fresh From the Press
                    </h2>
                </div>

                {/* Article grid */}
                {articles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                        {articles.map((article) => (
                            <ArticleCard key={article.slug} {...article} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-ink-muted mt-10">
                        No articles published yet.
                    </p>
                )}

                {/* View all button */}
                <div className="mt-10 text-center">
                    <Link
                        href="/articles"
                        className="border border-ink text-ink uppercase tracking-wide text-sm font-medium px-8 py-3 hover:bg-ink hover:text-cream-light transition inline-flex items-center gap-2"
                    >
                        View All Articles
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
