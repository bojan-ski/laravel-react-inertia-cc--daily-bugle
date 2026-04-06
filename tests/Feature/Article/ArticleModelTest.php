<?php

namespace Tests\Feature\Article;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArticleModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_article_belongs_to_an_author(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->recycle($author)->create();

        $this->assertInstanceOf(User::class, $article->author);
        $this->assertTrue($article->author->is($author));
    }

    public function test_user_has_many_articles(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(3)->recycle($author)->create();

        $this->assertCount(3, $author->articles);
    }

    public function test_scope_published_returns_only_approved_articles_with_published_at(): void
    {
        $author = User::factory()->author()->create();

        Article::factory()->approved()->recycle($author)->create();
        Article::factory()->approved()->recycle($author)->create();

        $published = Article::published()->get();

        $this->assertCount(2, $published);
    }

    public function test_scope_published_excludes_drafts(): void
    {
        $author = User::factory()->author()->create();
        Article::factory()->draft()->recycle($author)->create();

        $this->assertCount(0, Article::published()->get());
    }

    public function test_scope_published_excludes_pending(): void
    {
        $author = User::factory()->author()->create();
        Article::factory()->pending()->recycle($author)->create();

        $this->assertCount(0, Article::published()->get());
    }

    public function test_scope_published_excludes_rejected(): void
    {
        $author = User::factory()->author()->create();
        Article::factory()->rejected()->recycle($author)->create();

        $this->assertCount(0, Article::published()->get());
    }

    public function test_scope_published_excludes_approved_without_published_at(): void
    {
        $author = User::factory()->author()->create();
        Article::factory()->recycle($author)->create([
            'status' => ArticleStatus::Approved,
            'published_at' => null,
        ]);

        $this->assertCount(0, Article::published()->get());
    }

    public function test_scope_by_status_filters_correctly(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(2)->draft()->recycle($author)->create();
        Article::factory(3)->pending()->recycle($author)->create();

        $this->assertCount(2, Article::byStatus(ArticleStatus::Draft)->get());
        $this->assertCount(3, Article::byStatus(ArticleStatus::Pending)->get());
    }

    public function test_scope_by_author_filters_correctly(): void
    {
        $author1 = User::factory()->author()->create();
        $author2 = User::factory()->author()->create();

        Article::factory(2)->recycle($author1)->create();
        Article::factory(3)->recycle($author2)->create();

        $this->assertCount(2, Article::byAuthor($author1)->get());
        $this->assertCount(3, Article::byAuthor($author2)->get());
    }

    public function test_status_helper_methods_return_correct_values(): void
    {
        $author = User::factory()->author()->create();

        $draft = Article::factory()->draft()->recycle($author)->create();
        $pending = Article::factory()->pending()->recycle($author)->create();
        $approved = Article::factory()->approved()->recycle($author)->create();
        $rejected = Article::factory()->rejected()->recycle($author)->create();

        $this->assertTrue($draft->isDraft());
        $this->assertFalse($draft->isPending());

        $this->assertTrue($pending->isPending());
        $this->assertFalse($pending->isDraft());

        $this->assertTrue($approved->isApproved());
        $this->assertTrue($approved->isPublished());

        $this->assertTrue($rejected->isRejected());
        $this->assertFalse($rejected->isPublished());
    }

    public function test_factory_states_create_correct_statuses(): void
    {
        $author = User::factory()->author()->create();

        $draft = Article::factory()->draft()->recycle($author)->create();
        $pending = Article::factory()->pending()->recycle($author)->create();
        $approved = Article::factory()->approved()->recycle($author)->create();
        $rejected = Article::factory()->rejected()->recycle($author)->create();

        $this->assertEquals(ArticleStatus::Draft, $draft->status);
        $this->assertNull($draft->published_at);

        $this->assertEquals(ArticleStatus::Pending, $pending->status);
        $this->assertNull($pending->published_at);

        $this->assertEquals(ArticleStatus::Approved, $approved->status);
        $this->assertNotNull($approved->published_at);

        $this->assertEquals(ArticleStatus::Rejected, $rejected->status);
        $this->assertNull($rejected->published_at);
        $this->assertNotNull($rejected->rejection_reason);
    }

    public function test_slug_is_generated_correctly(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->recycle($author)->create([
            'title' => 'Test Article Title',
        ]);

        $this->assertStringStartsWith('test-article-title', $article->slug);
    }

    public function test_status_defaults_to_draft(): void
    {
        $article = new Article;

        $this->assertEquals('draft', $article->getAttributes()['status']);
    }

    public function test_home_page_displays_latest_articles(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(3)->approved()->recycle($author)->create();

        $response = $this->get(route('home'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Home')
            ->has('latestArticles', 3)
        );
    }

    public function test_home_page_returns_empty_array_when_no_articles(): void
    {
        $response = $this->get(route('home'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Home')
            ->has('latestArticles', 0)
        );
    }

    public function test_home_page_returns_max_six_articles(): void
    {
        $author = User::factory()->author()->create();
        Article::factory(10)->approved()->recycle($author)->create();

        $response = $this->get(route('home'));

        $response->assertInertia(fn ($page) => $page
            ->has('latestArticles', 6)
        );
    }
}
