<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'latestArticles' => Article::published()
                ->with('author:id,name')
                ->latest('published_at')
                ->take(6)
                ->get()
                ->map(fn (Article $article) => [
                    'title' => $article->title,
                    'excerpt' => $article->excerpt,
                    'author' => $article->author->name,
                    'date' => $article->published_at->format('F j, Y'),
                    'slug' => $article->slug,
                    'featuredImage' => $article->featuredImageUrl(),
                    'featuredImageThumbnail' => $article->featuredImageThumbnailUrl(),
                ]),
        ]);
    }
}
