<?php

namespace Tests\Feature\Admin;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_dashboard(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/admin');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Dashboard')
            ->has('stats')
        );
    }

    public function test_author_cannot_access_admin_dashboard(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->get('/admin');

        $response->assertForbidden();
    }

    public function test_reader_cannot_access_admin_dashboard(): void
    {
        $reader = User::factory()->create();

        $response = $this->actingAs($reader)->get('/admin');

        $response->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $response = $this->get('/admin');

        $response->assertRedirect('/login');
    }

    public function test_stats_display_correct_article_counts(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        Article::factory()->draft()->recycle($author)->count(2)->create();
        Article::factory()->pending()->recycle($author)->count(3)->create();
        Article::factory()->approved()->recycle($author)->count(5)->create();
        Article::factory()->rejected()->recycle($author)->count(1)->create();

        $response = $this->actingAs($admin)->get('/admin');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Dashboard')
            ->where('stats.totalArticles', 11)
            ->where('stats.pendingApproval', 3)
            ->where('stats.publishedArticles', 5)
            ->where('stats.draftArticles', 2)
        );
    }

    public function test_stats_display_correct_user_counts(): void
    {
        $admin = User::factory()->admin()->create();

        User::factory()->count(4)->create(); // readers
        User::factory()->author()->count(2)->create();

        $response = $this->actingAs($admin)->get('/admin');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Dashboard')
            ->where('stats.totalReaders', 4)
            ->where('stats.totalAuthors', 2)
        );
    }

    public function test_pending_count_reflects_actual_pending_articles(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->count(3)->create();
        Article::factory()->draft()->recycle($author)->count(2)->create();

        $response = $this->actingAs($admin)->get('/admin');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Dashboard')
            ->where('stats.pendingApproval', 0)
        );

        Article::factory()->pending()->recycle($author)->count(4)->create();

        $response = $this->actingAs($admin)->get('/admin');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Dashboard')
            ->where('stats.pendingApproval', 4)
        );
    }
}
