<?php

namespace App\Http\Controllers;

use App\Http\Requests\Article\ArticleIndexRequest;
use App\Models\Article;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ArticleController extends Controller
{
    public function index(ArticleIndexRequest $request): Response
    {
        $search = $request->searchTerm();
        $sort = $request->sortDirection();

        $articles = Article::published()
            ->with('author:id,name')
            ->when($search !== '', fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->when(
                $sort === 'oldest',
                fn ($query) => $query->oldest('published_at'),
                fn ($query) => $query->latest('published_at'),
            )
            ->paginate(12)
            ->withQueryString()
            ->through(fn (Article $article) => [
                'title' => $article->title,
                'excerpt' => $article->excerpt,
                'author' => $article->author->name,
                'date' => $article->published_at->format('F j, Y'),
                'slug' => $article->slug,
                'featuredImage' => $article->featuredImageUrl(),
                'featuredImageThumbnail' => $article->featuredImageThumbnailUrl(),
            ]);

        return Inertia::render('Articles/Index', [
            'articles' => $articles,
            'filters' => [
                'search' => $search !== '' ? $search : null,
                'sort' => $sort,
            ],
        ]);
    }

    public function show(Article $article): Response
    {
        if (! $article->isPublished()) {
            throw new NotFoundHttpException;
        }

        $article->load('author:id,name');

        return Inertia::render('Articles/Show', [
            'article' => [
                'title' => $article->title,
                'body' => $article->body,
                'excerpt' => $article->excerpt,
                'author' => $article->author->name,
                'date' => $article->published_at->format('F j, Y'),
                'slug' => $article->slug,
                'featuredImage' => $article->featuredImageUrl(),
            ],
            'isBookmarked' => auth()->check() ? auth()->user()->hasBookmarked($article) : false,
        ]);
    }
}
