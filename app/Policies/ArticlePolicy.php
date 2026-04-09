<?php

namespace App\Policies;

use App\Models\Article;
use App\Models\User;

class ArticlePolicy
{
    public function view(User $user, Article $article): bool
    {
        return $user->id === $article->user_id;
    }

    public function update(User $user, Article $article): bool
    {
        if ($user->id !== $article->user_id) {
            return false;
        }

        if ($article->isPending()) {
            return false;
        }

        return true;
    }

    public function delete(User $user, Article $article): bool
    {
        return $user->id === $article->user_id;
    }
}
