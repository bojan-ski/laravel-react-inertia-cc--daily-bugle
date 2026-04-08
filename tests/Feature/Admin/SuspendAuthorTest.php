<?php

namespace Tests\Feature\Admin;

use App\Enums\UserStatus;
use App\Mail\AuthorSuspendedMail;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class SuspendAuthorTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_suspend_an_active_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $response = $this->actingAs($admin)->post("/admin/authors/{$author->id}/suspend");

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Author suspended. Notification sent.');
    }

    public function test_suspended_author_has_suspended_status(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($admin)->post("/admin/authors/{$author->id}/suspend");

        $this->assertDatabaseHas('users', [
            'id' => $author->id,
            'status' => UserStatus::Suspended->value,
        ]);
    }

    public function test_suspension_email_is_sent(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create(['name' => 'Test Author']);

        $this->actingAs($admin)->post("/admin/authors/{$author->id}/suspend");

        Mail::assertSent(AuthorSuspendedMail::class, function (AuthorSuspendedMail $mail) use ($author) {
            return $mail->hasTo($author->email)
                && $mail->authorName === 'Test Author';
        });
    }

    public function test_suspension_email_has_correct_subject(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($admin)->post("/admin/authors/{$author->id}/suspend");

        Mail::assertSent(AuthorSuspendedMail::class, function (AuthorSuspendedMail $mail) {
            return $mail->hasSubject('Your Account Has Been Suspended — The Daily Bugle');
        });
    }

    public function test_suspended_author_cannot_log_in(): void
    {
        $author = User::factory()->author()->suspended()->create([
            'password' => bcrypt('password'),
        ]);

        $response = $this->post('/login', [
            'email' => $author->email,
            'password' => 'password',
        ]);

        $response->assertSessionHasErrors('email');
    }

    public function test_admin_can_unsuspend_a_suspended_author(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->suspended()->create();

        $response = $this->actingAs($admin)->post("/admin/authors/{$author->id}/unsuspend");

        $response->assertRedirect();
        $response->assertSessionHas('success', 'Author account reactivated.');
        $this->assertDatabaseHas('users', [
            'id' => $author->id,
            'status' => UserStatus::Active->value,
        ]);
    }

    public function test_unsuspended_author_can_log_in_again(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->suspended()->create([
            'password' => bcrypt('password'),
        ]);

        $this->actingAs($admin)->post("/admin/authors/{$author->id}/unsuspend");

        $response = $this->post('/login', [
            'email' => $author->email,
            'password' => 'password',
        ]);

        $response->assertRedirect();
        $response->assertSessionHasNoErrors();
    }

    public function test_no_email_is_sent_on_unsuspend(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->suspended()->create();

        $this->actingAs($admin)->post("/admin/authors/{$author->id}/unsuspend");

        Mail::assertNothingSent();
    }

    public function test_cannot_suspend_an_already_suspended_author(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->suspended()->create();

        $response = $this->actingAs($admin)->post("/admin/authors/{$author->id}/suspend");

        $response->assertStatus(409);
        Mail::assertNothingSent();
    }

    public function test_cannot_unsuspend_an_already_active_author(): void
    {
        $admin = User::factory()->admin()->create();
        $author = User::factory()->author()->create();

        $response = $this->actingAs($admin)->post("/admin/authors/{$author->id}/unsuspend");

        $response->assertStatus(409);
    }

    public function test_cannot_suspend_a_non_author_user(): void
    {
        Mail::fake();
        $admin = User::factory()->admin()->create();
        $reader = User::factory()->create();
        $anotherAdmin = User::factory()->admin()->create();

        $this->actingAs($admin)->post("/admin/authors/{$reader->id}/suspend")->assertNotFound();
        $this->actingAs($admin)->post("/admin/authors/{$anotherAdmin->id}/suspend")->assertNotFound();
        Mail::assertNothingSent();
    }

    public function test_author_cannot_access_suspend_endpoint(): void
    {
        $author = User::factory()->author()->create();
        $otherAuthor = User::factory()->author()->create();

        $this->actingAs($author)->post("/admin/authors/{$otherAuthor->id}/suspend")->assertForbidden();
    }

    public function test_reader_cannot_access_suspend_endpoint(): void
    {
        $reader = User::factory()->create();
        $author = User::factory()->author()->create();

        $this->actingAs($reader)->post("/admin/authors/{$author->id}/suspend")->assertForbidden();
    }

    public function test_guest_is_redirected_to_login(): void
    {
        $author = User::factory()->author()->create();

        $this->post("/admin/authors/{$author->id}/suspend")->assertRedirect('/login');
        $this->post("/admin/authors/{$author->id}/unsuspend")->assertRedirect('/login');
    }
}
