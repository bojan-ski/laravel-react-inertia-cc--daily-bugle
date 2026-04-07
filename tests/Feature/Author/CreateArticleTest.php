<?php

namespace Tests\Feature\Author;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class CreateArticleTest extends TestCase
{
    use RefreshDatabase;

    public function test_author_can_view_create_article_page(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->get('/author/articles/create');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Create')
        );
    }

    public function test_author_can_save_article_as_draft(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'My Draft Article',
            'body' => 'Some article body content.',
            'excerpt' => 'A brief excerpt.',
            'submit_for_approval' => false,
        ]);

        $response->assertRedirect('/author/articles');
        $response->assertSessionHas('success', 'Article saved as draft.');

        $this->assertDatabaseHas('articles', [
            'user_id' => $author->id,
            'title' => 'My Draft Article',
            'status' => 'draft',
            'published_at' => null,
        ]);
    }

    public function test_draft_article_has_draft_status_and_null_published_at(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Draft Status Test',
            'body' => 'Body content here.',
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Draft Status Test')->first();

        $this->assertNotNull($article);
        $this->assertEquals('draft', $article->status->value);
        $this->assertNull($article->published_at);
    }

    public function test_author_can_submit_article_for_approval(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Submitted Article',
            'body' => 'Body content for approval.',
            'submit_for_approval' => true,
        ]);

        $response->assertRedirect('/author/articles');
        $response->assertSessionHas('success', 'Article submitted for approval.');

        $this->assertDatabaseHas('articles', [
            'user_id' => $author->id,
            'title' => 'Submitted Article',
            'status' => 'pending',
            'published_at' => null,
        ]);
    }

    public function test_submitted_article_has_pending_status_and_null_published_at(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Pending Status Test',
            'body' => 'Body content here.',
            'submit_for_approval' => true,
        ]);

        $article = Article::where('title', 'Pending Status Test')->first();

        $this->assertNotNull($article);
        $this->assertEquals('pending', $article->status->value);
        $this->assertNull($article->published_at);
    }

    public function test_title_is_required(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'body' => 'Some body content.',
        ]);

        $response->assertSessionHasErrors('title');
    }

    public function test_body_is_required(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Title Without Body',
        ]);

        $response->assertSessionHasErrors('body');
    }

    public function test_slug_is_auto_generated_from_title(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'My Amazing Article Title',
            'body' => 'Body content.',
        ]);

        $this->assertDatabaseHas('articles', [
            'slug' => 'my-amazing-article-title',
        ]);
    }

    public function test_reader_cannot_access_create_article_page(): void
    {
        $reader = User::factory()->create();

        $response = $this->actingAs($reader)->get('/author/articles/create');

        $response->assertForbidden();
    }

    public function test_reader_cannot_store_article(): void
    {
        $reader = User::factory()->create();

        $response = $this->actingAs($reader)->post('/author/articles', [
            'title' => 'Unauthorized Article',
            'body' => 'Body content.',
        ]);

        $response->assertForbidden();
        $this->assertDatabaseMissing('articles', ['title' => 'Unauthorized Article']);
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $response = $this->get('/author/articles/create');

        $response->assertRedirect('/login');
    }

    public function test_guest_cannot_store_article(): void
    {
        $response = $this->post('/author/articles', [
            'title' => 'Guest Article',
            'body' => 'Body.',
        ]);

        $response->assertRedirect('/login');
    }

    public function test_title_max_length_is_255(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => str_repeat('a', 256),
            'body' => 'Body content.',
        ]);

        $response->assertSessionHasErrors('title');
    }

    public function test_excerpt_max_length_is_500(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Valid Title',
            'body' => 'Body content.',
            'excerpt' => str_repeat('a', 501),
        ]);

        $response->assertSessionHasErrors('excerpt');
    }

    public function test_excerpt_is_optional(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'No Excerpt Article',
            'body' => 'Body content.',
        ]);

        $response->assertRedirect('/author/articles');

        $this->assertDatabaseHas('articles', [
            'title' => 'No Excerpt Article',
            'excerpt' => null,
        ]);
    }

    public function test_duplicate_slug_gets_suffix(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Same Title',
            'body' => 'First article.',
        ]);

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Same Title',
            'body' => 'Second article.',
        ]);

        $this->assertDatabaseHas('articles', ['slug' => 'same-title']);
        $this->assertDatabaseHas('articles', ['slug' => 'same-title-2']);
    }
}
