<?php

namespace App\Services\Admin;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Services\ArticleService as BaseArticleService;

/**
 * Admin-specific article actions.
 *
 * Wraps the shared ArticleService to give admin-only side-effects
 * (e.g. author notification emails on approve/reject) a dedicated
 * home without polluting the shared transition logic.
 */
class ArticleService
{
    public function __construct(private BaseArticleService $articleService) {}

    public function approve(Article $article): Article
    {
        return $this->articleService->transition($article, ArticleStatus::Approved);
    }

    public function reject(Article $article, string $reason): Article
    {
        return $this->articleService->transition($article, ArticleStatus::Rejected, $reason);
    }
}
