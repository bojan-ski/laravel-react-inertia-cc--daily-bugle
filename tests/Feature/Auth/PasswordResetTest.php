<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_guest_can_view_forgot_password_page(): void
    {
        $this->get('/forgot-password')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('Auth/ForgotPassword'));
    }

    public function test_password_reset_link_is_sent_for_valid_email(): void
    {
        Notification::fake();

        $user = User::factory()->create();

        $this->post('/forgot-password', [
            'email' => $user->email,
        ])->assertSessionHas('success');

        Notification::assertSentTo($user, ResetPassword::class);
    }

    public function test_forgot_password_shows_success_for_nonexistent_email(): void
    {
        Notification::fake();

        $this->post('/forgot-password', [
            'email' => 'nonexistent@example.com',
        ])->assertSessionHas('success');

        Notification::assertNothingSent();
    }

    public function test_forgot_password_validates_email_required(): void
    {
        $this->post('/forgot-password', [
            'email' => '',
        ])->assertSessionHasErrors('email');
    }

    public function test_forgot_password_validates_email_format(): void
    {
        $this->post('/forgot-password', [
            'email' => 'not-an-email',
        ])->assertSessionHasErrors('email');
    }

    public function test_guest_can_view_reset_password_page(): void
    {
        $this->get('/reset-password/test-token?email=user@example.com')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Auth/ResetPassword')
                ->where('token', 'test-token')
                ->where('email', 'user@example.com'));
    }

    public function test_password_can_be_reset_with_valid_token(): void
    {
        $user = User::factory()->create();

        $token = Password::createToken($user);

        $this->post('/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'new-password123',
            'password_confirmation' => 'new-password123',
        ])->assertRedirect('/login')
            ->assertSessionHas('success', 'Your password has been reset.');

        $this->assertTrue(Hash::check('new-password123', $user->fresh()->password));
    }

    public function test_password_reset_fails_with_invalid_token(): void
    {
        $user = User::factory()->create();

        $this->post('/reset-password', [
            'token' => 'invalid-token',
            'email' => $user->email,
            'password' => 'new-password123',
            'password_confirmation' => 'new-password123',
        ])->assertSessionHasErrors('email');
    }

    public function test_password_reset_fails_with_mismatched_passwords(): void
    {
        $user = User::factory()->create();

        $token = Password::createToken($user);

        $this->post('/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'new-password123',
            'password_confirmation' => 'different-password',
        ])->assertSessionHasErrors('password');
    }

    public function test_password_reset_fails_with_short_password(): void
    {
        $user = User::factory()->create();

        $token = Password::createToken($user);

        $this->post('/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'short',
            'password_confirmation' => 'short',
        ])->assertSessionHasErrors('password');
    }

    public function test_authenticated_user_cannot_access_forgot_password(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/forgot-password')
            ->assertRedirect('/');
    }

    public function test_authenticated_user_cannot_access_reset_password(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->get('/reset-password/test-token')
            ->assertRedirect('/');
    }
}
