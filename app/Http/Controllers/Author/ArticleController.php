<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
use App\Http\Requests\Author\StoreArticleRequest;
use App\Http\Requests\Author\UpdateArticleRequest;
use App\Models\Article;
use App\Services\Author\ArticleService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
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
                'featuredImageThumbnail' => $article->featuredImageThumbnailUrl(),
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

    public function edit(Article $article): Response
    {
        Gate::authorize('view', $article);

        return Inertia::render('Author/Articles/Edit', [
            'article' => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'excerpt' => $article->excerpt,
                'body' => $article->body,
                'status' => $article->status->value,
                'rejectionReason' => $article->rejection_reason,
                'featuredImage' => $article->featuredImageUrl(),
            ],
        ]);
    }

    public function update(UpdateArticleRequest $request, Article $article, ArticleService $service): RedirectResponse
    {
        Gate::authorize('update', $article);

        $validated = $request->validated();
        $resubmit = (bool) ($validated['resubmit'] ?? false);

        $service->update($article, $validated, $resubmit);

        $message = $resubmit && $article->status->value === 'pending'
            ? 'Article submitted for approval.'
            : 'Article updated.';

        return redirect()->route('author.articles.index')->with('success', $message);
    }

    public function destroy(Article $article, ArticleService $service): RedirectResponse
    {
        Gate::authorize('delete', $article);

        $service->delete($article);

        return redirect()->route('author.articles.index')->with('success', 'Article deleted.');
    }
}
