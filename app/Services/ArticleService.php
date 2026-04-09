<?php

namespace App\Services;

use App\Enums\ArticleStatus;
use App\Exceptions\InvalidStatusTransitionException;
use App\Models\Article;

class ArticleService
{
    /** @var array<string, list<string>> */
    private const array VALID_TRANSITIONS = [
        'draft' => ['pending', 'draft'],
        'pending' => ['approved', 'rejected'],
        'approved' => ['pending'],
        'rejected' => ['pending', 'draft'],
    ];

    public function transition(Article $article, ArticleStatus $newStatus, ?string $reason = null): Article
    {
        $from = $article->status;

        if ($from === $newStatus) {
            return $article;
        }

        $allowed = self::VALID_TRANSITIONS[$from->value] ?? [];

        if (! in_array($newStatus->value, $allowed)) {
            throw new InvalidStatusTransitionException($from, $newStatus);
        }

        $article->status = $newStatus;

        match ($newStatus) {
            ArticleStatus::Approved => $article->published_at === null ? $article->published_at = now() : null,
            ArticleStatus::Rejected => $article->fill([
                'rejection_reason' => $reason,
                'published_at' => null,
            ]),
            ArticleStatus::Pending => $article->rejection_reason = null,
            ArticleStatus::Draft => $article->fill([
                'published_at' => null,
                'rejection_reason' => null,
            ]),
        };

        $article->save();

        return $article;
    }
}
