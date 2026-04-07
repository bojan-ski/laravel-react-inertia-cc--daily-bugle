<?php

namespace Tests\Feature\Bookmark;

use App\Models\Article;
use App\Models\Bookmark;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class BookmarkTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_authenticated_user_can_bookmark_an_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create();

        $response = $this->actingAs($user)->post("/articles/{$article->slug}/bookmark");

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Article bookmarked.');
        $this->assertDatabaseHas('bookmarks', [
            'user_id' => $user->id,
            'article_id' => $article->id,
        ]);
    }

    public function test_authenticated_user_can_unbookmark_an_article(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create();

        Bookmark::create(['user_id' => $user->id, 'article_id' => $article->id]);

        $response = $this->actingAs($user)->post("/articles/{$article->slug}/bookmark");

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Bookmark removed.');
        $this->assertDatabaseMissing('bookmarks', [
            'user_id' => $user->id,
            'article_id' => $article->id,
        ]);
    }

    public function test_bookmarking_same_article_twice_toggles(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create();

        $this->actingAs($user)->post("/articles/{$article->slug}/bookmark");
        $this->assertDatabaseHas('bookmarks', [
            'user_id' => $user->id,
            'article_id' => $article->id,
        ]);

        $this->actingAs($user)->post("/articles/{$article->slug}/bookmark");
        $this->assertDatabaseMissing('bookmarks', [
            'user_id' => $user->id,
            'article_id' => $article->id,
        ]);
    }

    public function test_guest_cannot_bookmark(): void
    {
        $article = Article::factory()->approved()->create();

        $this->post("/articles/{$article->slug}/bookmark")
            ->assertRedirect('/login');
    }

    public function test_authenticated_user_can_view_bookmarks_page(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->get('/bookmarks')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Bookmarks/Index')
                ->has('bookmarks', 0)
            );
    }

    public function test_guest_cannot_view_bookmarks_page(): void
    {
        $this->get('/bookmarks')
            ->assertRedirect('/login');
    }

    public function test_bookmarks_page_shows_only_own_bookmarks(): void
    {
        $user = User::factory()->create();
        $otherUser = User::factory()->create();

        $ownArticle = Article::factory()->approved()->create(['title' => 'My Bookmarked Article']);
        $otherArticle = Article::factory()->approved()->create(['title' => 'Other User Article']);

        Bookmark::create(['user_id' => $user->id, 'article_id' => $ownArticle->id]);
        Bookmark::create(['user_id' => $otherUser->id, 'article_id' => $otherArticle->id]);

        $this->actingAs($user)->get('/bookmarks')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Bookmarks/Index')
                ->has('bookmarks', 1)
                ->where('bookmarks.0.title', 'My Bookmarked Article')
            );
    }

    public function test_bookmarks_page_excludes_unpublished_articles(): void
    {
        $user = User::factory()->create();

        $publishedArticle = Article::factory()->approved()->create(['title' => 'Published Article']);
        $draftArticle = Article::factory()->draft()->create(['title' => 'Draft Article']);

        Bookmark::create(['user_id' => $user->id, 'article_id' => $publishedArticle->id]);
        Bookmark::create(['user_id' => $user->id, 'article_id' => $draftArticle->id]);

        $this->actingAs($user)->get('/bookmarks')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Bookmarks/Index')
                ->has('bookmarks', 1)
                ->where('bookmarks.0.title', 'Published Article')
            );
    }

    public function test_article_show_page_includes_is_bookmarked_false(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create();

        $this->actingAs($user)->get("/articles/{$article->slug}")
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Articles/Show')
                ->where('isBookmarked', false)
            );
    }

    public function test_article_show_page_includes_is_bookmarked_true(): void
    {
        $user = User::factory()->create();
        $article = Article::factory()->approved()->create();

        Bookmark::create(['user_id' => $user->id, 'article_id' => $article->id]);

        $this->actingAs($user)->get("/articles/{$article->slug}")
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Articles/Show')
                ->where('isBookmarked', true)
            );
    }
}
