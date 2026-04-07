<?php

namespace App\Services;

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

    private function generateUniqueSlug(string $title): string
    {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (Article::where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.++$counter;
        }

        return $slug;
    }
}
