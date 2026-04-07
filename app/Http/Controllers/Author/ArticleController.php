<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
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
}
