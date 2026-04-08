<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ArticleStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $articleStats = Article::selectRaw('
            COUNT(*) as total,
            COUNT(CASE WHEN status = ? THEN 1 END) as pending,
            COUNT(CASE WHEN status = ? AND published_at IS NOT NULL AND published_at <= ? THEN 1 END) as published,
            COUNT(CASE WHEN status = ? THEN 1 END) as drafts
        ', [
            ArticleStatus::Pending->value,
            ArticleStatus::Approved->value,
            now(),
            ArticleStatus::Draft->value,
        ])->first();

        $userStats = User::selectRaw('
            COUNT(CASE WHEN role = ? THEN 1 END) as readers,
            COUNT(CASE WHEN role = ? THEN 1 END) as authors
        ', [
            UserRole::Reader->value,
            UserRole::Author->value,
        ])->first();

        $stats = [
            'totalArticles' => $articleStats->total,
            'pendingApproval' => $articleStats->pending,
            'publishedArticles' => $articleStats->published,
            'draftArticles' => $articleStats->drafts,
            'totalReaders' => $userStats->readers,
            'totalAuthors' => $userStats->authors,
        ];

        return Inertia::render('Admin/Dashboard', ['stats' => $stats]);
    }
}
