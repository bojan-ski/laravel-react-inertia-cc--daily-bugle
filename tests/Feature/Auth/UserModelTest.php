<?php

namespace Tests\Feature\Auth;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use Tests\TestCase;

class UserModelTest extends TestCase
{
    use LazilyRefreshDatabase;

    public function test_default_user_has_reader_role(): void
    {
        $user = User::factory()->create();

        $this->assertSame(UserRole::Reader, $user->role);
    }

    public function test_default_user_has_active_status(): void
    {
        $user = User::factory()->create();

        $this->assertSame(UserStatus::Active, $user->status);
    }

    public function test_is_reader_returns_true_for_reader(): void
    {
        $user = User::factory()->reader()->create();

        $this->assertTrue($user->isReader());
        $this->assertFalse($user->isAuthor());
        $this->assertFalse($user->isAdmin());
    }

    public function test_is_author_returns_true_for_author(): void
    {
        $user = User::factory()->author()->create();

        $this->assertTrue($user->isAuthor());
        $this->assertFalse($user->isReader());
        $this->assertFalse($user->isAdmin());
    }

    public function test_is_admin_returns_true_for_admin(): void
    {
        $user = User::factory()->admin()->create();

        $this->assertTrue($user->isAdmin());
        $this->assertFalse($user->isReader());
        $this->assertFalse($user->isAuthor());
    }

    public function test_is_active_returns_true_for_active_user(): void
    {
        $user = User::factory()->create();

        $this->assertTrue($user->isActive());
        $this->assertFalse($user->isSuspended());
    }

    public function test_is_suspended_returns_true_for_suspended_user(): void
    {
        $user = User::factory()->suspended()->create();

        $this->assertTrue($user->isSuspended());
        $this->assertFalse($user->isActive());
    }

    public function test_factory_reader_state_creates_reader(): void
    {
        $user = User::factory()->reader()->create();

        $this->assertSame(UserRole::Reader, $user->role);
    }

    public function test_factory_author_state_creates_author(): void
    {
        $user = User::factory()->author()->create();

        $this->assertSame(UserRole::Author, $user->role);
    }

    public function test_factory_admin_state_creates_admin(): void
    {
        $user = User::factory()->admin()->create();

        $this->assertSame(UserRole::Admin, $user->role);
    }

    public function test_factory_suspended_state_creates_suspended_user(): void
    {
        $user = User::factory()->suspended()->create();

        $this->assertSame(UserStatus::Suspended, $user->status);
    }

    public function test_role_is_cast_to_enum(): void
    {
        $user = User::factory()->admin()->create();

        $this->assertInstanceOf(UserRole::class, $user->role);
    }

    public function test_status_is_cast_to_enum(): void
    {
        $user = User::factory()->suspended()->create();

        $this->assertInstanceOf(UserStatus::class, $user->status);
    }
}
