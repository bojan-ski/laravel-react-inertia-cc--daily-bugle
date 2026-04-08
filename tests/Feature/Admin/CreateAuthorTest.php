<?php

namespace Tests\Feature\Admin;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Mail\AuthorCredentialsMail;
use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class CreateAuthorTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_authors_index_page(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/admin/authors');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Authors/Index')
            ->has('authors')
        );
    }

    public function test_authors_index_shows_only_authors(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create(['name' => 'Test Author']);
        User::factory()->create(['name' => 'A Reader']);

        $response = $this->actingAs($admin)->get('/admin/authors');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->has('authors', 1)
            ->where('authors.0.name', 'Test Author')
        );
    }

    public function test_authors_index_shows_article_count(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();
        Article::factory()->count(3)->recycle($author)->create();

        $response = $this->actingAs($admin)->get('/admin/authors');

        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->where('authors.0.articlesCount', 3)
        );
    }

    public function test_admin_can_view_create_author_page(): void
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->get('/admin/authors/create');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Admin/Authors/Create')
        );
    }

    public function test_admin_can_create_an_author_account(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'New Author',
            'email' => 'newauthor@example.com',
        ]);

        $response->assertRedirect('/admin/authors');
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('users', [
            'name' => 'New Author',
            'email' => 'newauthor@example.com',
            'role' => UserRole::Author->value,
            'status' => UserStatus::Active->value,
        ]);
    }

    public function test_created_author_has_correct_role_and_status(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'New Author',
            'email' => 'newauthor@example.com',
        ]);

        $author = User::where('email', 'newauthor@example.com')->first();
        $this->assertEquals(UserRole::Author, $author->role);
        $this->assertEquals(UserStatus::Active, $author->status);
    }

    public function test_credentials_email_is_sent_to_new_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'New Author',
            'email' => 'newauthor@example.com',
        ]);

        Mail::assertSent(AuthorCredentialsMail::class, function (AuthorCredentialsMail $mail) {
            return $mail->hasTo('newauthor@example.com')
                && $mail->authorName === 'New Author'
                && $mail->email === 'newauthor@example.com'
                && strlen($mail->password) === 16;
        });
    }

    public function test_credentials_email_has_correct_subject(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'New Author',
            'email' => 'newauthor@example.com',
        ]);

        Mail::assertSent(AuthorCredentialsMail::class, function (AuthorCredentialsMail $mail) {
            return $mail->hasSubject('Your Author Account at The Daily Bugle');
        });
    }

    public function test_duplicate_email_is_rejected(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        User::factory()->create(['email' => 'taken@example.com']);

        $response = $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'Duplicate Author',
            'email' => 'taken@example.com',
        ]);

        $response->assertSessionHasErrors('email');
        Mail::assertNothingSent();
    }

    public function test_name_is_required(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->post('/admin/authors', [
            'name' => '',
            'email' => 'valid@example.com',
        ]);

        $response->assertSessionHasErrors('name');
        Mail::assertNothingSent();
    }

    public function test_email_is_required_and_must_be_valid(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'Author',
            'email' => '',
        ]);
        $response->assertSessionHasErrors('email');

        $response = $this->actingAs($admin)->post('/admin/authors', [
            'name' => 'Author',
            'email' => 'not-an-email',
        ]);
        $response->assertSessionHasErrors('email');

        Mail::assertNothingSent();
    }

    public function test_author_cannot_access_author_management(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->get('/admin/authors')->assertForbidden();
        $this->actingAs($author)->get('/admin/authors/create')->assertForbidden();
        $this->actingAs($author)->post('/admin/authors', [
            'name' => 'Test',
            'email' => 'test@example.com',
        ])->assertForbidden();
    }

    public function test_reader_cannot_access_author_management(): void
    {
        $reader = User::factory()->create();

        $this->actingAs($reader)->get('/admin/authors')->assertForbidden();
        $this->actingAs($reader)->get('/admin/authors/create')->assertForbidden();
        $this->actingAs($reader)->post('/admin/authors', [
            'name' => 'Test',
            'email' => 'test@example.com',
        ])->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $this->get('/admin/authors')->assertRedirect('/login');
        $this->get('/admin/authors/create')->assertRedirect('/login');
        $this->post('/admin/authors', [
            'name' => 'Test',
            'email' => 'test@example.com',
        ])->assertRedirect('/login');
    }
}
