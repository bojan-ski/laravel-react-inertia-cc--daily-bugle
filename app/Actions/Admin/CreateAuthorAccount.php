<?php

namespace App\Actions\Admin;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Mail\AuthorCredentialsMail;
use App\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class CreateAuthorAccount
{
    /**
     * @param  array{name: string, email: string}  $data
     */
    public function handle(array $data): User
    {
        $password = Str::random(16);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $password,
            'role' => UserRole::Author,
            'status' => UserStatus::Active,
        ]);

        Mail::to($user)->send(new AuthorCredentialsMail(
            authorName: $user->name,
            email: $user->email,
            password: $password,
        ));

        return $user;
    }
}
