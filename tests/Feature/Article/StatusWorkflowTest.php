<?php

namespace Tests\Feature\Article;

use App\Enums\ArticleStatus;
use App\Exceptions\InvalidStatusTransitionException;
use App\Models\Article;
use App\Models\User;
use App\Services\ArticleService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StatusWorkflowTest extends TestCase
{
    use RefreshDatabase;

    private ArticleService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = app(ArticleService::class);
    }

    // --- Valid transitions ---

    public function test_draft_can_transition_to_pending(): void
    {
        $article = Article::factory()->draft()->create();

        $result = $this->service->transition($article, ArticleStatus::Pending);

        $this->assertTrue($result->isPending());
    }

    public function test_draft_to_draft_is_a_noop(): void
    {
        $article = Article::factory()->draft()->create();

        $result = $this->service->transition($article, ArticleStatus::Draft);

        $this->assertTrue($result->isDraft());
    }

    public function test_pending_can_transition_to_approved(): void
    {
        $article = Article::factory()->pending()->create();

        $result = $this->service->transition($article, ArticleStatus::Approved);

        $this->assertTrue($result->isApproved());
    }

    public function test_pending_can_transition_to_rejected(): void
    {
        $article = Article::factory()->pending()->create();

        $result = $this->service->transition($article, ArticleStatus::Rejected, 'Not good enough');

        $this->assertTrue($result->isRejected());
    }

    public function test_rejected_can_transition_to_pending(): void
    {
        $article = Article::factory()->rejected()->create();

        $result = $this->service->transition($article, ArticleStatus::Pending);

        $this->assertTrue($result->isPending());
    }

    public function test_rejected_can_transition_to_draft(): void
    {
        $article = Article::factory()->rejected()->create();

        $result = $this->service->transition($article, ArticleStatus::Draft);

        $this->assertTrue($result->isDraft());
    }

    public function test_approved_can_transition_to_pending(): void
    {
        $article = Article::factory()->approved()->create();

        $result = $this->service->transition($article, ArticleStatus::Pending);

        $this->assertTrue($result->isPending());
    }

    // --- Invalid transitions ---

    public function test_draft_cannot_transition_to_approved(): void
    {
        $article = Article::factory()->draft()->create();

        $this->expectException(InvalidStatusTransitionException::class);
        $this->expectExceptionMessage('Invalid status transition from draft to approved.');

        $this->service->transition($article, ArticleStatus::Approved);
    }

    public function test_draft_cannot_transition_to_rejected(): void
    {
        $article = Article::factory()->draft()->create();

        $this->expectException(InvalidStatusTransitionException::class);

        $this->service->transition($article, ArticleStatus::Rejected);
    }

    public function test_pending_cannot_transition_to_draft(): void
    {
        $article = Article::factory()->pending()->create();

        $this->expectException(InvalidStatusTransitionException::class);

        $this->service->transition($article, ArticleStatus::Draft);
    }

    public function test_approved_cannot_transition_to_draft(): void
    {
        $article = Article::factory()->approved()->create();

        $this->expectException(InvalidStatusTransitionException::class);

        $this->service->transition($article, ArticleStatus::Draft);
    }

    public function test_approved_cannot_transition_to_rejected(): void
    {
        $article = Article::factory()->approved()->create();

        $this->expectException(InvalidStatusTransitionException::class);

        $this->service->transition($article, ArticleStatus::Rejected);
    }

    public function test_rejected_cannot_transition_to_approved(): void
    {
        $article = Article::factory()->rejected()->create();

        $this->expectException(InvalidStatusTransitionException::class);

        $this->service->transition($article, ArticleStatus::Approved);
    }

    // --- Side effects ---

    public function test_transition_to_approved_sets_published_at(): void
    {
        $article = Article::factory()->pending()->create(['published_at' => null]);

        $this->service->transition($article, ArticleStatus::Approved);

        $this->assertNotNull($article->fresh()->published_at);
    }

    public function test_transition_to_approved_does_not_overwrite_existing_published_at(): void
    {
        $publishedAt = now()->subDay()->startOfSecond();
        $article = Article::factory()->pending()->create(['published_at' => $publishedAt]);

        $this->service->transition($article, ArticleStatus::Approved);

        $fresh = $article->fresh();
        $this->assertNotNull($fresh->published_at);
        $this->assertTrue(
            $fresh->published_at->startOfSecond()->equalTo($publishedAt),
            "Expected published_at to be {$publishedAt}, got {$fresh->published_at}"
        );
    }

    public function test_transition_to_rejected_sets_rejection_reason_and_clears_published_at(): void
    {
        $article = Article::factory()->pending()->create(['published_at' => now()]);

        $this->service->transition($article, ArticleStatus::Rejected, 'Poor quality');

        $article->refresh();
        $this->assertEquals('Poor quality', $article->rejection_reason);
        $this->assertNull($article->published_at);
    }

    public function test_transition_to_pending_clears_rejection_reason(): void
    {
        $article = Article::factory()->rejected()->create(['rejection_reason' => 'Bad content']);

        $this->service->transition($article, ArticleStatus::Pending);

        $this->assertNull($article->fresh()->rejection_reason);
    }

    public function test_transition_to_draft_clears_published_at_and_rejection_reason(): void
    {
        $article = Article::factory()->rejected()->create([
            'rejection_reason' => 'Needs work',
            'published_at' => now(),
        ]);

        $this->service->transition($article, ArticleStatus::Draft);

        $article->refresh();
        $this->assertNull($article->published_at);
        $this->assertNull($article->rejection_reason);
    }

    // --- Policy: pending articles cannot be edited ---

    public function test_author_can_view_pending_article_edit_page(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($author)->get("/author/articles/{$article->id}/edit");

        $response->assertOk();
    }

    public function test_author_cannot_submit_edit_for_pending_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'body' => 'Updated body',
        ]);

        $response->assertForbidden();
    }

    public function test_author_can_edit_draft_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->recycle($author)->create();

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'body' => 'Updated body',
        ]);

        $response->assertRedirect();
        $this->assertEquals('Updated Title', $article->fresh()->title);
    }

    public function test_author_can_edit_rejected_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->rejected()->recycle($author)->create();

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'body' => 'Updated body',
        ]);

        $response->assertRedirect();
        $this->assertEquals('Updated Title', $article->fresh()->title);
    }

    public function test_author_can_edit_approved_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->approved()->recycle($author)->create();

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'body' => 'Updated body',
        ]);

        $response->assertRedirect();
        $this->assertEquals('Updated Title', $article->fresh()->title);
    }

    public function test_approved_article_reverts_to_pending_when_edited(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->approved()->recycle($author)->create();

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'body' => 'Updated body',
        ]);

        $this->assertTrue($article->fresh()->isPending());
    }

    // --- Integration: Admin approve/reject use transition ---

    public function test_admin_approve_uses_transition(): void
    {
        $admin = User::factory()->admin()->create();
        $article = Article::factory()->pending()->create(['published_at' => null]);

        $this->actingAs($admin)->post("/admin/articles/{$article->id}/approve");

        $article->refresh();
        $this->assertTrue($article->isApproved());
        $this->assertNotNull($article->published_at);
    }

    public function test_admin_reject_uses_transition(): void
    {
        $admin = User::factory()->admin()->create();
        $article = Article::factory()->pending()->create(['published_at' => now()]);

        $this->actingAs($admin)->post("/admin/articles/{$article->id}/reject", [
            'rejection_reason' => 'Not suitable',
        ]);

        $article->refresh();
        $this->assertTrue($article->isRejected());
        $this->assertEquals('Not suitable', $article->rejection_reason);
        $this->assertNull($article->published_at);
    }

    // --- Integration: Author resubmit uses transition ---

    public function test_author_resubmit_uses_transition_and_clears_rejection_reason(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->rejected()->recycle($author)->create([
            'rejection_reason' => 'Fix this',
        ]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => $article->title,
            'excerpt' => $article->excerpt,
            'body' => $article->body,
            'resubmit' => true,
        ]);

        $article->refresh();
        $this->assertTrue($article->isPending());
        $this->assertNull($article->rejection_reason);
    }
}
