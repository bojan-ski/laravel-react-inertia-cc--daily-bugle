<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BookmarkController extends Controller
{
    public function toggle(Request $request, Article $article): RedirectResponse
    {
        $user = $request->user();

        if ($user->hasBookmarked($article)) {
            $user->bookmarks()->where('article_id', $article->id)->delete();

            return back()->with('success', 'Bookmark removed.');
        }

        $user->bookmarks()->create(['article_id' => $article->id]);

        return back()->with('success', 'Article bookmarked.');
    }

    public function index(Request $request): Response
    {
        $bookmarks = $request->user()
            ->bookmarkedArticles()
            ->with('author:id,name')
            ->published()
            ->latest('bookmarks.created_at')
            ->get()
            ->map(fn (Article $article) => [
                'title' => $article->title,
                'excerpt' => $article->excerpt,
                'author' => $article->author->name,
                'date' => $article->published_at->format('F j, Y'),
                'slug' => $article->slug,
            ]);

        return Inertia::render('Bookmarks/Index', [
            'bookmarks' => $bookmarks,
        ]);
    }
}
