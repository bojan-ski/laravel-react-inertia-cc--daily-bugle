export interface Article {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
}

export interface ArticleDetail {
    title: string;
    body: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
}

export interface AuthorArticle {
    id: number;
    title: string;
    slug: string;
    status: 'draft' | 'pending' | 'approved' | 'rejected';
    excerpt: string | null;
    rejectionReason: string | null;
    publishedAt: string | null;
    createdAt: string;
}
