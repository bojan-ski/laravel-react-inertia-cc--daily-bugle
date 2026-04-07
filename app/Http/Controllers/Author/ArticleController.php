<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
use App\Http\Requests\Author\StoreArticleRequest;
use App\Services\ArticleService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(Request $request): Response
    {
        $articles = $request->user()
            ->articles()
            ->latest()
            ->get()
            ->map(fn ($article) => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'status' => $article->status->value,
                'excerpt' => $article->excerpt,
                'rejectionReason' => $article->rejection_reason,
                'publishedAt' => $article->published_at?->format('F j, Y'),
                'createdAt' => $article->created_at->format('F j, Y'),
            ]);

        return Inertia::render('Author/Articles/Index', [
            'articles' => $articles,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Author/Articles/Create');
    }

    public function store(StoreArticleRequest $request, ArticleService $service): RedirectResponse
    {
        $validated = $request->validated();
        $submitForApproval = (bool) ($validated['submit_for_approval'] ?? false);

        $service->create($request->user(), $validated, $submitForApproval);

        $message = $submitForApproval
            ? 'Article submitted for approval.'
            : 'Article saved as draft.';

        return redirect()->route('author.articles.index')->with('success', $message);
    }
}
