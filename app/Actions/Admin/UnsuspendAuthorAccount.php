<?php

namespace App\Actions\Admin;

use App\Enums\UserStatus;
use App\Models\User;

class UnsuspendAuthorAccount
{
    public function handle(User $author): void
    {
        $author->update(['status' => UserStatus::Active]);
    }
}
