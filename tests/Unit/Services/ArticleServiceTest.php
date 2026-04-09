<?php

namespace Tests\Unit\Services;

use App\Models\User;
use App\Services\Author\ArticleService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArticleServiceTest extends TestCase
{
    use RefreshDatabase;

    private ArticleService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = app(ArticleService::class);
    }

    public function test_creates_article_with_correct_attributes(): void
    {
        $author = User::factory()->author()->create();

        $article = $this->service->create($author, [
            'title' => 'Test Article',
            'body' => 'Article body content.',
            'excerpt' => 'Brief excerpt.',
        ]);

        $this->assertEquals('Test Article', $article->title);
        $this->assertEquals('Article body content.', $article->body);
        $this->assertEquals('Brief excerpt.', $article->excerpt);
        $this->assertEquals($author->id, $article->user_id);
    }

    public function test_generates_slug_from_title(): void
    {
        $author = User::factory()->author()->create();

        $article = $this->service->create($author, [
            'title' => 'My Great Article Title',
            'body' => 'Body content.',
        ]);

        $this->assertEquals('my-great-article-title', $article->slug);
    }

    public function test_handles_duplicate_slugs_with_suffix(): void
    {
        $author = User::factory()->author()->create();

        $this->service->create($author, [
            'title' => 'Duplicate Title',
            'body' => 'First article.',
        ]);

        $second = $this->service->create($author, [
            'title' => 'Duplicate Title',
            'body' => 'Second article.',
        ]);

        $this->assertEquals('duplicate-title-2', $second->slug);
    }

    public function test_handles_multiple_duplicate_slugs(): void
    {
        $author = User::factory()->author()->create();

        $this->service->create($author, [
            'title' => 'Same Title',
            'body' => 'First.',
        ]);

        $this->service->create($author, [
            'title' => 'Same Title',
            'body' => 'Second.',
        ]);

        $third = $this->service->create($author, [
            'title' => 'Same Title',
            'body' => 'Third.',
        ]);

        $this->assertEquals('same-title-3', $third->slug);
    }

    public function test_sets_status_to_draft_when_not_submitting(): void
    {
        $author = User::factory()->author()->create();

        $article = $this->service->create($author, [
            'title' => 'Draft Article',
            'body' => 'Body.',
        ], false);

        $this->assertTrue($article->isDraft());
    }

    public function test_sets_status_to_pending_when_submitting(): void
    {
        $author = User::factory()->author()->create();

        $article = $this->service->create($author, [
            'title' => 'Submitted Article',
            'body' => 'Body.',
        ], true);

        $this->assertTrue($article->isPending());
    }
}
