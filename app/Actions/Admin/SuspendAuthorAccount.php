<?php

namespace App\Actions\Admin;

use App\Enums\UserStatus;
use App\Mail\AuthorSuspendedMail;
use App\Models\User;
use Illuminate\Support\Facades\Mail;

class SuspendAuthorAccount
{
    public function handle(User $author): void
    {
        $author->update(['status' => UserStatus::Suspended]);

        Mail::to($author->email)->send(new AuthorSuspendedMail($author->name));
    }
}
