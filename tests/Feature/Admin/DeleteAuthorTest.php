<?php

namespace Tests\Feature\Admin;

use App\Mail\AuthorDeletedMail;
use App\Models\Article;
use App\Models\Bookmark;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class DeleteAuthorTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_admin_can_delete_an_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $response = $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        $response->assertRedirect(route('admin.authors.index'));
        $response->assertSessionHas('success', 'Author account and all associated articles deleted. Notification sent.');
    }

    public function test_deleted_author_is_removed_from_database(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        $this->assertDatabaseMissing('users', ['id' => $author->id]);
    }

    public function test_authors_articles_are_cascade_deleted(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $articles = Article::factory(3)->for($author, 'author')->create();

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        foreach ($articles as $article) {
            $this->assertDatabaseMissing('articles', ['id' => $article->id]);
        }
    }

    public function test_bookmarks_on_authors_articles_are_cascade_deleted(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        $reader = User::factory()->create();
        $article = Article::factory()->for($author, 'author')->approved()->create();
        $bookmark = Bookmark::create([
            'user_id' => $reader->id,
            'article_id' => $article->id,
        ]);

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        $this->assertDatabaseMissing('bookmarks', ['id' => $bookmark->id]);
    }

    public function test_notification_email_is_sent_to_deleted_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create(['name' => 'Deleted Author', 'email' => 'deleted@example.com']);

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        Mail::assertSent(AuthorDeletedMail::class, function (AuthorDeletedMail $mail) {
            return $mail->hasTo('deleted@example.com')
                && $mail->authorName === 'Deleted Author';
        });
    }

    public function test_email_has_correct_subject(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        Mail::assertSent(AuthorDeletedMail::class, function (AuthorDeletedMail $mail) {
            return $mail->hasSubject('Your Account Has Been Removed — The Daily Bugle');
        });
    }

    public function test_cannot_delete_a_non_author_user(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $reader = User::factory()->create();
        $anotherAdmin = User::factory()->admin()->create();

        $this->actingAs($admin)->delete("/admin/authors/{$reader->id}")->assertNotFound();
        $this->actingAs($admin)->delete("/admin/authors/{$anotherAdmin->id}")->assertNotFound();
        Mail::assertNothingSent();
    }

    public function test_author_cannot_access_delete_endpoint(): void
    {
        $author = User::factory()->author()->create();
        $otherAuthor = User::factory()->author()->create();

        $this->actingAs($author)->delete("/admin/authors/{$otherAuthor->id}")->assertForbidden();
    }

    public function test_reader_cannot_access_delete_endpoint(): void
    {
        $reader = User::factory()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($reader)->delete("/admin/authors/{$author->id}")->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $author = User::factory()->author()->create();

        $this->delete("/admin/authors/{$author->id}")->assertRedirect('/login');
    }

    public function test_authors_list_no_longer_shows_deleted_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create(['name' => 'Gone Author']);

        $this->actingAs($admin)->delete("/admin/authors/{$author->id}");

        $response = $this->actingAs($admin)->get('/admin/authors');
        $response->assertOk();

        $authors = $response->original->getData()['page']['props']['authors'];
        $names = collect($authors)->pluck('name')->toArray();
        $this->assertNotContains('Gone Author', $names);
    }
}
