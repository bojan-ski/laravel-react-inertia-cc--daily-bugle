export interface Article {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
    featuredImage?: string | null;
    featuredImageThumbnail?: string | null;
}

export interface ArticleDetail {
    title: string;
    body: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
    featuredImage?: string | null;
}

export type ArticleStatus = 'draft' | 'pending' | 'approved' | 'rejected';

export interface EditArticle {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    body: string;
    status: ArticleStatus;
    rejectionReason: string | null;
    featuredImage: string | null;
}

export interface AuthorArticle {
    id: number;
    title: string;
    slug: string;
    status: ArticleStatus;
    excerpt: string | null;
    rejectionReason: string | null;
    publishedAt: string | null;
    createdAt: string;
    featuredImageThumbnail: string | null;
}
