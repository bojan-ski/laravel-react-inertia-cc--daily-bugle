export interface PendingArticle {
    id: number;
    title: string;
    excerpt: string | null;
    author: string;
    createdAt: string;
}

export interface DashboardStats {
    totalArticles: number;
    pendingApproval: number;
    publishedArticles: number;
    draftArticles: number;
    totalReaders: number;
    totalAuthors: number;
}
