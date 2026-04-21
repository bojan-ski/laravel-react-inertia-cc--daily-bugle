<?php

namespace App\Models;

use App\Enums\ArticleStatus;
use Database\Factories\ArticleFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class Article extends Model
{
    /** @use HasFactory<ArticleFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'slug',
        'excerpt',
        'body',
        'featured_image',
        'status',
        'rejection_reason',
        'published_at',
    ];

    /** @var array<string, mixed> */
    protected $attributes = [
        'status' => 'draft',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => ArticleStatus::class,
            'published_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * @return HasMany<Bookmark, $this>
     */
    public function bookmarks(): HasMany
    {
        return $this->hasMany(Bookmark::class);
    }

    /**
     * @param  Builder<Article>  $query
     */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', ArticleStatus::Approved)
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    /**
     * @param  Builder<Article>  $query
     */
    public function scopeByStatus(Builder $query, ArticleStatus $status): void
    {
        $query->where('status', $status);
    }

    /**
     * @param  Builder<Article>  $query
     */
    public function scopeByAuthor(Builder $query, User $user): void
    {
        $query->where('user_id', $user->id);
    }

    public function isPublished(): bool
    {
        return $this->status === ArticleStatus::Approved
            && $this->published_at !== null
            && $this->published_at->lte(now());
    }

    public function isDraft(): bool
    {
        return $this->status === ArticleStatus::Draft;
    }

    public function isPending(): bool
    {
        return $this->status === ArticleStatus::Pending;
    }

    public function isApproved(): bool
    {
        return $this->status === ArticleStatus::Approved;
    }

    public function isRejected(): bool
    {
        return $this->status === ArticleStatus::Rejected;
    }

    public function featuredImageUrl(): ?string
    {
        if (! $this->featured_image) {
            return null;
        }

        return Storage::disk('public')->url($this->featured_image);
    }

    public function featuredImageThumbnailUrl(): ?string
    {
        if (! $this->featured_image) {
            return null;
        }

        $thumbnailPath = str_replace('articles/', 'articles/thumbnails/', $this->featured_image);

        return Storage::disk('public')->url($thumbnailPath);
    }

    /**
     * @return array{
     *     title: string,
     *     excerpt: ?string,
     *     author: string,
     *     date: string,
     *     slug: string,
     *     featuredImage: ?string,
     *     featuredImageThumbnail: ?string
     * }
     */
    public function toCardArray(): array
    {
        return [
            'title' => $this->title,
            'excerpt' => $this->excerpt,
            'author' => $this->author->name,
            'date' => $this->published_at->format('F j, Y'),
            'slug' => $this->slug,
            'featuredImage' => $this->featuredImageUrl(),
            'featuredImageThumbnail' => $this->featuredImageThumbnailUrl(),
        ];
    }
}
