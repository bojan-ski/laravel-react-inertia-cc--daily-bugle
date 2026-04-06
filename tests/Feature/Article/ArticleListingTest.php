<?php

namespace Tests\Feature\Article;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ArticleListingTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_view_articles_page(): void
    {
        $response = $this->get('/articles');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Articles/Index')
        );
    }

    public function test_authenticated_user_can_view_articles_page(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->get('/articles');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Articles/Index')
        );
    }

    public function test_only_published_articles_are_shown(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create(['title' => 'Published Article']);
        Article::factory()->draft()->recycle($author)->create(['title' => 'Draft Article']);
        Article::factory()->pending()->recycle($author)->create(['title' => 'Pending Article']);
        Article::factory()->rejected()->recycle($author)->create(['title' => 'Rejected Article']);

        $response = $this->get('/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Articles/Index')
            ->has('articles.data', 1)
            ->where('articles.data.0.title', 'Published Article')
        );
    }

    public function test_articles_are_paginated_at_12_per_page(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(15)->approved()->recycle($author)->create();

        $response = $this->get('/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 12)
        );
    }

    public function test_default_sort_is_newest_first(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create([
            'title' => 'Old Article',
            'published_at' => now()->subDays(5),
        ]);
        Article::factory()->approved()->recycle($author)->create([
            'title' => 'New Article',
            'published_at' => now(),
        ]);

        $response = $this->get('/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('articles.data.0.title', 'New Article')
            ->where('articles.data.1.title', 'Old Article')
        );
    }

    public function test_sort_by_oldest_first(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create([
            'title' => 'Old Article',
            'published_at' => now()->subDays(5),
        ]);
        Article::factory()->approved()->recycle($author)->create([
            'title' => 'New Article',
            'published_at' => now(),
        ]);

        $response = $this->get('/articles?sort=oldest');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('articles.data.0.title', 'Old Article')
            ->where('articles.data.1.title', 'New Article')
        );
    }

    public function test_search_filters_articles_by_title(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create(['title' => 'City Council Meeting']);
        Article::factory()->approved()->recycle($author)->create(['title' => 'Weather Report']);

        $response = $this->get('/articles?search=Council');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 1)
            ->where('articles.data.0.title', 'City Council Meeting')
        );
    }

    public function test_search_and_sort_work_together(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create([
            'title' => 'Council Report One',
            'published_at' => now()->subDays(5),
        ]);
        Article::factory()->approved()->recycle($author)->create([
            'title' => 'Council Report Two',
            'published_at' => now(),
        ]);
        Article::factory()->approved()->recycle($author)->create([
            'title' => 'Weather Report',
            'published_at' => now(),
        ]);

        $response = $this->get('/articles?search=Council&sort=oldest');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 2)
            ->where('articles.data.0.title', 'Council Report One')
            ->where('articles.data.1.title', 'Council Report Two')
        );
    }

    public function test_empty_search_shows_all_articles(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(3)->approved()->recycle($author)->create();

        $response = $this->get('/articles?search=');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 3)
        );
    }

    public function test_no_results_returns_empty_data(): void
    {
        $author = User::factory()->author()->create();
        Article::factory()->approved()->recycle($author)->create(['title' => 'Weather Report']);

        $response = $this->get('/articles?search=nonexistent');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 0)
        );
    }

    public function test_pagination_links_present_when_more_than_12_articles(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(15)->approved()->recycle($author)->create();

        $response = $this->get('/articles');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.links')
        );

        $response = $this->get('/articles?page=2');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('articles.data', 3)
        );
    }
}
