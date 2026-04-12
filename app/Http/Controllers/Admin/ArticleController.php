<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ArticleStatus;
use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Services\Admin\ArticleService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function pending(): Response
    {
        $articles = Article::byStatus(ArticleStatus::Pending)
            ->with('author:id,name')
            ->latest()
            ->get()
            ->map(fn (Article $article) => [
                'id' => $article->id,
                'title' => $article->title,
                'excerpt' => $article->excerpt,
                'author' => $article->author->name,
                'createdAt' => $article->created_at->format('F j, Y'),
                'featuredImageThumbnail' => $article->featuredImageThumbnailUrl(),
            ]);

        return Inertia::render('Admin/Articles/Pending', ['articles' => $articles]);
    }

    public function approve(Article $article, ArticleService $service): RedirectResponse
    {
        if (! $article->isPending()) {
            abort(404);
        }

        $service->approve($article);

        return back()->with('success', 'Article approved and published.');
    }

    public function reject(Request $request, Article $article, ArticleService $service): RedirectResponse
    {
        if (! $article->isPending()) {
            abort(404);
        }

        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:1000'],
        ]);

        $service->reject($article, $validated['rejection_reason']);

        return back()->with('success', 'Article rejected.');
    }
}
