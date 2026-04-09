<?php

namespace App\Services\Author;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Models\User;
use App\Services\ArticleService as BaseArticleService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class ArticleService
{
    public function __construct(
        private BaseArticleService $articleService,
        private ImageService $imageService,
    ) {}

    public function create(User $author, array $data, bool $submitForApproval = false): Article
    {
        $slug = $this->generateUniqueSlug($data['title']);

        $articleData = [
            'title' => $data['title'],
            'slug' => $slug,
            'excerpt' => $data['excerpt'] ?? null,
            'body' => $data['body'],
            'status' => $submitForApproval ? ArticleStatus::Pending : ArticleStatus::Draft,
        ];

        if (isset($data['featured_image']) && $data['featured_image'] instanceof UploadedFile) {
            $articleData['featured_image'] = $this->imageService->upload($data['featured_image']);
        }

        return $author->articles()->create($articleData);
    }

    public function update(Article $article, array $data, bool $resubmit = false): Article
    {
        $article->title = $data['title'];
        $article->excerpt = $data['excerpt'] ?? null;
        $article->body = $data['body'];

        if ($article->isDirty('title')) {
            $article->slug = $this->generateUniqueSlug($data['title'], $article->id);
        }

        if (isset($data['featured_image']) && $data['featured_image'] instanceof UploadedFile) {
            $this->imageService->delete($article->featured_image);
            $article->featured_image = $this->imageService->upload($data['featured_image']);
        } elseif (! empty($data['remove_featured_image'])) {
            $this->imageService->delete($article->featured_image);
            $article->featured_image = null;
        }

        $wasApproved = $article->isApproved();

        $article->save();

        if ($wasApproved) {
            $this->articleService->transition($article, ArticleStatus::Pending);
        } elseif ($resubmit && ($article->isDraft() || $article->isRejected())) {
            $this->articleService->transition($article, ArticleStatus::Pending);
        }

        return $article;
    }

    public function delete(Article $article): void
    {
        $this->imageService->delete($article->featured_image);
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
