<?php

namespace Tests\Feature\Author;

use App\Models\Article;
use App\Models\Bookmark;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeleteArticleTest extends TestCase
{
    use RefreshDatabase;

    public function test_author_can_delete_own_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->delete("/author/articles/{$article->id}");

        $response->assertRedirect(route('author.articles.index'));
        $this->assertDatabaseMissing('articles', ['id' => $article->id]);
    }

    public function test_author_cannot_delete_another_authors_article(): void
    {
        $author = User::factory()->author()->create();
        $otherAuthor = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $otherAuthor->id]);

        $response = $this->actingAs($author)->delete("/author/articles/{$article->id}");

        $response->assertForbidden();
        $this->assertDatabaseHas('articles', ['id' => $article->id]);
    }

    public function test_reader_cannot_delete_articles(): void
    {
        $reader = User::factory()->create();
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($reader)->delete("/author/articles/{$article->id}");

        $response->assertForbidden();
        $this->assertDatabaseHas('articles', ['id' => $article->id]);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->delete("/author/articles/{$article->id}");

        $response->assertRedirect(route('login'));
        $this->assertDatabaseHas('articles', ['id' => $article->id]);
    }

    public function test_bookmarks_are_cascade_deleted(): void
    {
        $author = User::factory()->author()->create();
        $reader = User::factory()->create();
        $article = Article::factory()->approved()->create(['user_id' => $author->id]);
        Bookmark::create(['user_id' => $reader->id, 'article_id' => $article->id]);

        $this->assertDatabaseHas('bookmarks', ['article_id' => $article->id]);

        $this->actingAs($author)->delete("/author/articles/{$article->id}");

        $this->assertDatabaseMissing('bookmarks', ['article_id' => $article->id]);
    }

    public function test_delete_redirects_with_success_message(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->delete("/author/articles/{$article->id}");

        $response->assertRedirect(route('author.articles.index'));
        $response->assertSessionHas('success', 'Article deleted.');
    }

    public function test_author_can_delete_article_in_any_status(): void
    {
        $author = User::factory()->author()->create();

        $draft = Article::factory()->draft()->create(['user_id' => $author->id]);
        $pending = Article::factory()->pending()->create(['user_id' => $author->id]);
        $approved = Article::factory()->approved()->create(['user_id' => $author->id]);
        $rejected = Article::factory()->rejected()->create(['user_id' => $author->id]);

        $this->actingAs($author)->delete("/author/articles/{$draft->id}")->assertRedirect();
        $this->actingAs($author)->delete("/author/articles/{$pending->id}")->assertRedirect();
        $this->actingAs($author)->delete("/author/articles/{$approved->id}")->assertRedirect();
        $this->actingAs($author)->delete("/author/articles/{$rejected->id}")->assertRedirect();

        $this->assertDatabaseMissing('articles', ['id' => $draft->id]);
        $this->assertDatabaseMissing('articles', ['id' => $pending->id]);
        $this->assertDatabaseMissing('articles', ['id' => $approved->id]);
        $this->assertDatabaseMissing('articles', ['id' => $rejected->id]);
    }
}
