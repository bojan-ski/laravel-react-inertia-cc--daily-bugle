<?php

namespace Tests\Feature\Article;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ArticleShowTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_authenticated_user_can_view_published_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create(['title' => 'Test Article']);

        $response = $this->actingAs($user)->get("/articles/{$article->slug}");

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Articles/Show')
            ->where('article.title', 'Test Article')
        );
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $article = Article::factory()->approved()->create();

        $this->get("/articles/{$article->slug}")
            ->assertRedirect('/login');
    }

    public function test_guest_is_redirected_back_to_article_after_login(): void
    {
        $article = Article::factory()->approved()->create();
        $user = User::factory()->reader()->create(['password' => 'password123']);

        $this->get("/articles/{$article->slug}")
            ->assertRedirect('/login');

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'password123',
        ])->assertRedirect("/articles/{$article->slug}");
    }

    public function test_404_for_nonexistent_slug(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/articles/nonexistent-slug')
            ->assertNotFound();
    }

    public function test_404_for_draft_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->draft()->create();

        $this->actingAs($user)
            ->get("/articles/{$article->slug}")
            ->assertNotFound();
    }

    public function test_404_for_pending_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->pending()->create();

        $this->actingAs($user)
            ->get("/articles/{$article->slug}")
            ->assertNotFound();
    }

    public function test_404_for_rejected_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->rejected()->create();

        $this->actingAs($user)
            ->get("/articles/{$article->slug}")
            ->assertNotFound();
    }

    public function test_article_page_shows_correct_data(): void
    {
        $author = User::factory()->author()->create(['name' => 'Jane Reporter']);
        $article = Article::factory()->approved()->recycle($author)->create([
            'title' => 'Breaking News Story',
            'body' => 'The full article body content.',
            'excerpt' => 'A short excerpt.',
        ]);

        $user = User::factory()->create();

        $response = $this->actingAs($user)->get("/articles/{$article->slug}");

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Articles/Show')
            ->where('article.title', 'Breaking News Story')
            ->where('article.body', 'The full article body content.')
            ->where('article.excerpt', 'A short excerpt.')
            ->where('article.author', 'Jane Reporter')
            ->where('article.slug', $article->slug)
        );
    }
}
