<?php

namespace Tests\Feature\Author;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class EditArticleTest extends TestCase
{
    use RefreshDatabase;

    public function test_author_can_view_edit_page_for_own_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->get("/author/articles/{$article->id}/edit");

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Author/Articles/Edit')
            ->has('article')
            ->where('article.id', $article->id)
            ->where('article.title', $article->title)
            ->where('article.body', $article->body)
        );
    }

    public function test_author_cannot_view_edit_page_for_another_authors_article(): void
    {
        $author = User::factory()->author()->create();
        $otherAuthor = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $otherAuthor->id]);

        $response = $this->actingAs($author)->get("/author/articles/{$article->id}/edit");

        $response->assertForbidden();
    }

    public function test_author_can_update_own_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Title',
            'body' => 'Updated body content.',
            'excerpt' => 'Updated excerpt.',
        ]);

        $response->assertRedirect('/author/articles');
        $response->assertSessionHas('success', 'Article updated.');

        $this->assertDatabaseHas('articles', [
            'id' => $article->id,
            'title' => 'Updated Title',
            'body' => 'Updated body content.',
            'excerpt' => 'Updated excerpt.',
        ]);
    }

    public function test_title_change_regenerates_slug(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create([
            'user_id' => $author->id,
            'title' => 'Original Title',
            'slug' => 'original-title',
        ]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Brand New Title',
            'body' => $article->body,
        ]);

        $article->refresh();
        $this->assertEquals('brand-new-title', $article->slug);
    }

    public function test_same_title_keeps_same_slug(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create([
            'user_id' => $author->id,
            'title' => 'Keep This Title',
            'slug' => 'keep-this-title',
        ]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Keep This Title',
            'body' => 'Updated body.',
        ]);

        $article->refresh();
        $this->assertEquals('keep-this-title', $article->slug);
    }

    public function test_updating_approved_article_keeps_approved_status(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->approved()->create(['user_id' => $author->id]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Approved Article',
            'body' => 'Updated body.',
        ]);

        $article->refresh();
        $this->assertEquals('approved', $article->status->value);
    }

    public function test_updating_pending_article_keeps_pending_status(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->pending()->create(['user_id' => $author->id]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Updated Pending Article',
            'body' => 'Updated body.',
        ]);

        $article->refresh();
        $this->assertEquals('pending', $article->status->value);
    }

    public function test_rejected_article_can_be_resubmitted(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->rejected()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Resubmitted Article',
            'body' => 'Fixed body content.',
            'resubmit' => true,
        ]);

        $response->assertRedirect('/author/articles');
        $response->assertSessionHas('success', 'Article submitted for approval.');

        $article->refresh();
        $this->assertEquals('pending', $article->status->value);
        $this->assertNull($article->rejection_reason);
    }

    public function test_draft_article_can_be_submitted_for_approval(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Submitted Draft',
            'body' => 'Body content.',
            'resubmit' => true,
        ]);

        $response->assertRedirect('/author/articles');
        $response->assertSessionHas('success', 'Article submitted for approval.');

        $article->refresh();
        $this->assertEquals('pending', $article->status->value);
    }

    public function test_resubmit_flag_ignored_for_non_rejected_article(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->approved()->create(['user_id' => $author->id]);

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Still Approved',
            'body' => 'Body content.',
            'resubmit' => true,
        ]);

        $article->refresh();
        $this->assertEquals('approved', $article->status->value);
    }

    public function test_reader_cannot_access_edit_page(): void
    {
        $reader = User::factory()->create();
        $article = Article::factory()->create();

        $response = $this->actingAs($reader)->get("/author/articles/{$article->id}/edit");

        $response->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $article = Article::factory()->create();

        $response = $this->get("/author/articles/{$article->id}/edit");

        $response->assertRedirect('/login');
    }

    public function test_validation_fails_with_empty_title(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => '',
            'body' => 'Body content.',
        ]);

        $response->assertSessionHasErrors('title');
    }

    public function test_validation_fails_with_empty_body(): void
    {
        $author = User::factory()->author()->create();
        $article = Article::factory()->draft()->create(['user_id' => $author->id]);

        $response = $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Valid Title',
            'body' => '',
        ]);

        $response->assertSessionHasErrors('body');
    }
}
