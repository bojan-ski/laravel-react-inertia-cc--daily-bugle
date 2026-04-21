<?php

namespace App\Services\Admin;

use App\Enums\ArticleStatus;
use App\Enums\UserRole;
use App\Models\Article;
use App\Models\User;

class DashboardStatsService
{
    /**
     * @return array{
     *     totalArticles: int,
     *     pendingApproval: int,
     *     publishedArticles: int,
     *     draftArticles: int,
     *     totalReaders: int,
     *     totalAuthors: int,
     * }
     */
    public function get(): array
    {
        $articleStats = Article::selectRaw('
            COUNT(*) as total,
            COUNT(CASE WHEN status = ? THEN 1 END) as pending,
            COUNT(CASE WHEN status = ? AND published_at IS NOT NULL AND published_at <= ? THEN 1 END) as published,
            COUNT(CASE WHEN status = ? THEN 1 END) as drafts
        ', [
            ArticleStatus::Pending->value,
            ArticleStatus::Approved->value,
            now(),
            ArticleStatus::Draft->value,
        ])->first();

        $userStats = User::selectRaw('
            COUNT(CASE WHEN role = ? THEN 1 END) as readers,
            COUNT(CASE WHEN role = ? THEN 1 END) as authors
        ', [
            UserRole::Reader->value,
            UserRole::Author->value,
        ])->first();

        return [
            'totalArticles' => $articleStats->total,
            'pendingApproval' => $articleStats->pending,
            'publishedArticles' => $articleStats->published,
            'draftArticles' => $articleStats->drafts,
            'totalReaders' => $userStats->readers,
            'totalAuthors' => $userStats->authors,
        ];
    }
}
