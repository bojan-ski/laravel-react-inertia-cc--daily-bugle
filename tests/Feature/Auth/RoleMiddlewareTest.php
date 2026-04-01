<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class RoleMiddlewareTest extends TestCase
{
    use LazilyRefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Route::middleware(['web', 'role:admin'])->get('/test-admin', fn () => 'admin-only');
        Route::middleware(['web', 'role:author,admin'])->get('/test-author-admin', fn () => 'author-or-admin');
    }

    public function test_user_with_correct_role_can_access_route(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->get('/test-admin')
            ->assertOk();
    }

    public function test_user_with_wrong_role_gets_403(): void
    {
        $reader = User::factory()->reader()->create();

        $this->actingAs($reader)
            ->get('/test-admin')
            ->assertForbidden();
    }

    public function test_author_can_access_author_admin_route(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)
            ->get('/test-author-admin')
            ->assertOk();
    }

    public function test_admin_can_access_author_admin_route(): void
    {
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)
            ->get('/test-author-admin')
            ->assertOk();
    }

    public function test_reader_cannot_access_author_admin_route(): void
    {
        $reader = User::factory()->reader()->create();

        $this->actingAs($reader)
            ->get('/test-author-admin')
            ->assertForbidden();
    }

    public function test_suspended_user_is_logged_out_and_redirected(): void
    {
        $suspended = User::factory()->admin()->suspended()->create();

        $this->actingAs($suspended)
            ->get('/test-admin')
            ->assertRedirect('/login')
            ->assertSessionHas('error', 'Your account has been suspended.');

        $this->assertGuest();
    }

    public function test_guest_gets_403(): void
    {
        $this->get('/test-admin')
            ->assertForbidden();
    }
}
