<?php

namespace Tests\Feature\Admin;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ApproveRejectArticleTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_pending_articles_page(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/admin/articles/pending');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Articles/Pending')
            ->has('articles')
        );
    }

    public function test_pending_page_shows_only_pending_articles(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        Article::factory()->draft()->recycle($author)->create(['title' => 'Draft Article']);
        Article::factory()->pending()->recycle($author)->create(['title' => 'Pending Article']);
        Article::factory()->approved()->recycle($author)->create(['title' => 'Approved Article']);
        Article::factory()->rejected()->recycle($author)->create(['title' => 'Rejected Article']);

        $response = $this->actingAs($admin)->get('/admin/articles/pending');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Articles/Pending')
            ->has('articles', 1)
            ->where('articles.0.title', 'Pending Article')
        );
    }

    public function test_admin_can_approve_a_pending_article(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($admin)->post("/admin/articles/{$article->id}/approve");

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Article approved and published.');

        $article->refresh();
        $this->assertEquals(ArticleStatus::Approved, $article->status);
        $this->assertNotNull($article->published_at);
    }

    public function test_approved_article_appears_on_public_articles_page(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create(['title' => 'My Great Article']);

        $this->actingAs($admin)->post("/admin/articles/{$article->id}/approve");

        $response = $this->get('/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('articles.data.0.title', 'My Great Article')
        );
    }

    public function test_admin_can_reject_a_pending_article_with_reason(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($admin)->post("/admin/articles/{$article->id}/reject", [
            'rejection_reason' => 'Needs more detail and sources.',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Article rejected.');

        $article->refresh();
        $this->assertEquals(ArticleStatus::Rejected, $article->status);
        $this->assertEquals('Needs more detail and sources.', $article->rejection_reason);
        $this->assertNull($article->published_at);
    }

    public function test_rejection_requires_a_reason(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($admin)->post("/admin/articles/{$article->id}/reject", [
            'rejection_reason' => '',
        ]);

        $response->assertSessionHasErrors('rejection_reason');

        $article->refresh();
        $this->assertEquals(ArticleStatus::Pending, $article->status);
    }

    public function test_cannot_approve_a_non_pending_article(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $draft = Article::factory()->draft()->recycle($author)->create();
        $approved = Article::factory()->approved()->recycle($author)->create();
        $rejected = Article::factory()->rejected()->recycle($author)->create();

        $this->actingAs($admin)->post("/admin/articles/{$draft->id}/approve")->assertNotFound();
        $this->actingAs($admin)->post("/admin/articles/{$approved->id}/approve")->assertNotFound();
        $this->actingAs($admin)->post("/admin/articles/{$rejected->id}/approve")->assertNotFound();
    }

    public function test_cannot_reject_a_non_pending_article(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $draft = Article::factory()->draft()->recycle($author)->create();
        $approved = Article::factory()->approved()->recycle($author)->create();
        $rejected = Article::factory()->rejected()->recycle($author)->create();

        $data = ['rejection_reason' => 'Some reason'];

        $this->actingAs($admin)->post("/admin/articles/{$draft->id}/reject", $data)->assertNotFound();
        $this->actingAs($admin)->post("/admin/articles/{$approved->id}/reject", $data)->assertNotFound();
        $this->actingAs($admin)->post("/admin/articles/{$rejected->id}/reject", $data)->assertNotFound();
    }

    public function test_author_cannot_access_pending_articles_page(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->get('/admin/articles/pending');

        $response->assertForbidden();
    }

    public function test_reader_cannot_access_pending_articles_page(): void
    {
        $reader = User::factory()->create();

        $response = $this->actingAs($reader)->get('/admin/articles/pending');

        $response->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $response = $this->get('/admin/articles/pending');

        $response->assertRedirect('/login');
    }

    public function test_empty_state_renders_when_no_pending_articles(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/admin/articles/pending');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Articles/Pending')
            ->has('articles', 0)
        );
    }

    public function test_pending_articles_include_author_name(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create(['name' => 'Jane Smith']);
        Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($admin)->get('/admin/articles/pending');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('articles.0.author', 'Jane Smith')
        );
    }

    public function test_rejection_reason_max_length_is_validated(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->recycle($author)->create();

        $response = $this->actingAs($admin)->post("/admin/articles/{$article->id}/reject", [
            'rejection_reason' => str_repeat('a', 1001),
        ]);

        $response->assertSessionHasErrors('rejection_reason');
    }
}
