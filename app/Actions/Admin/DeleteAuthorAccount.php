<?php

namespace App\Actions\Admin;

use App\Mail\AuthorDeletedMail;
use App\Models\User;
use Illuminate\Support\Facades\Mail;

class DeleteAuthorAccount
{
    public function handle(User $author): void
    {
        Mail::to($author->email)->send(new AuthorDeletedMail($author->name));

        $author->delete();
    }
}
