<?php

namespace App\Services\Author;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Models\User;
use Illuminate\Support\Str;

class ArticleService
{
    public function create(User $author, array $data, bool $submitForApproval = false): Article
    {
        $slug = $this->generateUniqueSlug($data['title']);

        return $author->articles()->create([
            'title' => $data['title'],
            'slug' => $slug,
            'excerpt' => $data['excerpt'] ?? null,
            'body' => $data['body'],
            'status' => $submitForApproval ? ArticleStatus::Pending : ArticleStatus::Draft,
        ]);
    }

    public function update(Article $article, array $data, bool $resubmit = false): Article
    {
        $article->title = $data['title'];
        $article->excerpt = $data['excerpt'] ?? null;
        $article->body = $data['body'];

        if ($article->isDirty('title')) {
            $article->slug = $this->generateUniqueSlug($data['title'], $article->id);
        }

        if ($resubmit && ($article->isDraft() || $article->isRejected())) {
            $article->status = ArticleStatus::Pending;
            $article->rejection_reason = null;
        }

        $article->save();

        return $article;
    }

    public function delete(Article $article): void
    {
        $article->delete();
    }

    private function generateUniqueSlug(string $title, ?int $excludeId = null): string
    {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (Article::where('slug', $slug)->when($excludeId, fn ($q) => $q->where('id', '!=', $excludeId))->exists()) {
            $slug = $baseSlug.'-'.++$counter;
        }

        return $slug;
    }
}
