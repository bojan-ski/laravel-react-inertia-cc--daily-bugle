export interface PendingArticle {
    id: number;
    title: string;
    excerpt: string | null;
    author: string;
    createdAt: string;
}

export type UserStatus = 'active' | 'suspended';

export interface Author {
    id: number;
    name: string;
    email: string;
    status: UserStatus;
    createdAt: string;
    articlesCount: number;
}

export interface DashboardStats {
    totalArticles: number;
    pendingApproval: number;
    publishedArticles: number;
    draftArticles: number;
    totalReaders: number;
    totalAuthors: number;
}
