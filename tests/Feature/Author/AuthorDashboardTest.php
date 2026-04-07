<?php

namespace Tests\Feature\Author;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class AuthorDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_author_can_view_dashboard(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles')
        );
    }

    public function test_reader_cannot_access_author_dashboard(): void
    {
        $reader = User::factory()->create();

        $response = $this->actingAs($reader)->get('/author/articles');

        $response->assertForbidden();
    }

    public function test_admin_cannot_access_author_dashboard(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/author/articles');

        $response->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $response = $this->get('/author/articles');

        $response->assertRedirect('/login');
    }

    public function test_dashboard_shows_only_own_articles(): void
    {
        $author = User::factory()->author()->create();
        $otherAuthor = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->count(3)->create();
        Article::factory()->approved()->recycle($otherAuthor)->count(2)->create();

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles', 3)
        );
    }

    public function test_dashboard_shows_articles_of_all_statuses(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->draft()->recycle($author)->create();
        Article::factory()->pending()->recycle($author)->create();
        Article::factory()->approved()->recycle($author)->create();
        Article::factory()->rejected()->recycle($author)->create();

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles', 4)
        );
    }

    public function test_articles_are_sorted_by_newest_first(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->draft()->recycle($author)->create([
            'title' => 'Older Article',
            'created_at' => now()->subDays(5),
        ]);
        Article::factory()->draft()->recycle($author)->create([
            'title' => 'Newer Article',
            'created_at' => now(),
        ]);

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles', 2)
            ->where('articles.0.title', 'Newer Article')
            ->where('articles.1.title', 'Older Article')
        );
    }

    public function test_empty_state_when_author_has_no_articles(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles', 0)
        );
    }

    public function test_rejected_articles_show_rejection_reason(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->rejected()->recycle($author)->create([
            'rejection_reason' => 'Content does not meet guidelines',
        ]);

        $response = $this->actingAs($author)->get('/author/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Index')
            ->has('articles', 1)
            ->where('articles.0.status', 'rejected')
            ->where('articles.0.rejectionReason', 'Content does not meet guidelines')
        );
    }
}
