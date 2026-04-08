<?php

namespace App\Services\Admin;

use App\Enums\ArticleStatus;
use App\Models\Article;

class ArticleService
{
    public function approve(Article $article): Article
    {
        $article->update([
            'status' => ArticleStatus::Approved,
            'published_at' => now(),
        ]);

        return $article;
    }

    public function reject(Article $article, string $reason): Article
    {
        $article->update([
            'status' => ArticleStatus::Rejected,
            'rejection_reason' => $reason,
            'published_at' => null,
        ]);

        return $article;
    }
}
