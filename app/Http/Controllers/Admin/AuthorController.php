<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\CreateAuthorAccount;
use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CreateAuthorRequest;
use App\Mail\AuthorDeletedMail;
use App\Mail\AuthorSuspendedMail;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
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

    public function suspend(User $author): RedirectResponse
    {
        abort_unless($author->role === UserRole::Author, 404);
        abort_unless($author->status === UserStatus::Active, 409);

        $author->update(['status' => UserStatus::Suspended]);

        Mail::to($author->email)->send(new AuthorSuspendedMail($author->name));

        return back()->with('success', 'Author suspended. Notification sent.');
    }

    public function unsuspend(User $author): RedirectResponse
    {
        abort_unless($author->role === UserRole::Author, 404);
        abort_unless($author->status === UserStatus::Suspended, 409);

        $author->update(['status' => UserStatus::Active]);

        return back()->with('success', 'Author account reactivated.');
    }

    public function destroy(User $author): RedirectResponse
    {
        abort_unless($author->role === UserRole::Author, 404);

        $name = $author->name;
        $email = $author->email;

        Mail::to($email)->send(new AuthorDeletedMail($name));

        $author->delete();

        return redirect()->route('admin.authors.index')
            ->with('success', 'Author account and all associated articles deleted. Notification sent.');
    }
}
