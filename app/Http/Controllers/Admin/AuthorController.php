<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\CreateAuthorAccount;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CreateAuthorRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AuthorController extends Controller
{
    public function index(): Response
    {
        $authors = User::where('role', UserRole::Author)
            ->withCount('articles')
            ->latest()
            ->get()
            ->map(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'status' => $user->status->value,
                'createdAt' => $user->created_at->format('F Y'),
                'articlesCount' => $user->articles_count,
            ]);

        return Inertia::render('Admin/Authors/Index', ['authors' => $authors]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Authors/Create');
    }

    public function store(CreateAuthorRequest $request, CreateAuthorAccount $action): RedirectResponse
    {
        $user = $action->handle($request->validated());

        return redirect()->route('admin.authors.index')
            ->with('success', "Author account created. Credentials sent to {$user->email}.");
    }
}
