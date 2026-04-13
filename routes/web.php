<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Admin\AuthorController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\ResetPasswordController;
use App\Http\Controllers\Author\ArticleController as AuthorArticleController;
use App\Http\Controllers\BookmarkController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Legal\PrivacyPolicyController;
use App\Http\Controllers\Legal\TermsOfServiceController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', AboutController::class)->name('about');
Route::get('/privacy-policy', PrivacyPolicyController::class)->name('privacy-policy');
Route::get('/terms-of-service', TermsOfServiceController::class)->name('terms-of-service');
Route::get('/articles', [ArticleController::class, 'index'])->name('articles.index');
Route::get('/articles/{article:slug}', [ArticleController::class, 'show'])
    ->middleware('auth')
    ->name('articles.show');

Route::middleware('auth')->group(function () {
    Route::post('/articles/{article:slug}/bookmark', [BookmarkController::class, 'toggle'])->name('articles.bookmark');
    Route::get('/bookmarks', [BookmarkController::class, 'index'])->name('bookmarks.index');
});

Route::middleware(['auth', 'role:author'])->prefix('author')->name('author.')->group(function () {
    Route::get('/articles', [AuthorArticleController::class, 'index'])->name('articles.index');
    Route::get('/articles/create', [AuthorArticleController::class, 'create'])->name('articles.create');
    Route::post('/articles', [AuthorArticleController::class, 'store'])->name('articles.store');
    Route::get('/articles/{article}/edit', [AuthorArticleController::class, 'edit'])->name('articles.edit');
    Route::put('/articles/{article}', [AuthorArticleController::class, 'update'])->name('articles.update');
    Route::delete('/articles/{article}', [AuthorArticleController::class, 'destroy'])->name('articles.destroy');
});

Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/articles/pending', [AdminArticleController::class, 'pending'])->name('articles.pending');
    Route::post('/articles/{article}/approve', [AdminArticleController::class, 'approve'])->name('articles.approve');
    Route::post('/articles/{article}/reject', [AdminArticleController::class, 'reject'])->name('articles.reject');
    Route::get('/authors', [AuthorController::class, 'index'])->name('authors.index');
    Route::get('/authors/create', [AuthorController::class, 'create'])->name('authors.create');
    Route::post('/authors', [AuthorController::class, 'store'])->name('authors.store');
    Route::post('/authors/{author}/suspend', [AuthorController::class, 'suspend'])->name('authors.suspend');
    Route::post('/authors/{author}/unsuspend', [AuthorController::class, 'unsuspend'])->name('authors.unsuspend');
    Route::delete('/authors/{author}', [AuthorController::class, 'destroy'])->name('authors.destroy');
});

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'show'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
    Route::get('/register', [RegisterController::class, 'show'])->name('register');
    Route::post('/register', [RegisterController::class, 'store']);
    Route::get('/forgot-password', [ForgotPasswordController::class, 'show'])->name('password.request');
    Route::post('/forgot-password', [ForgotPasswordController::class, 'store'])->name('password.email');
    Route::get('/reset-password/{token}', [ResetPasswordController::class, 'show'])->name('password.reset');
    Route::post('/reset-password', [ResetPasswordController::class, 'store'])->name('password.update');
});

Route::post('/logout', [LoginController::class, 'destroy'])
    ->middleware('auth')
    ->name('logout');
