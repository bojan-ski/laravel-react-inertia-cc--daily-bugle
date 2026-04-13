<?php

namespace App\Http\Controllers\Auth;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('Auth/Login');
    }

    public function store(LoginRequest $request): RedirectResponse
    {
        $user = User::where('email', $request->validated('email'))->first();

        if ($user && $user->status === UserStatus::Suspended) {
            return back()->withErrors([
                'email' => 'Your account has been suspended.',
            ]);
        }

        if (! Auth::attempt($request->validated())) {
            return back()->withErrors([
                'email' => 'Invalid credentials.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended($this->defaultRedirectPath($request->user()))
            ->with('success', 'Welcome back!');
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/')->with('success', 'You have been signed out.');
    }

    private function defaultRedirectPath(User $user): string
    {
        return match ($user->role) {
            UserRole::Author => '/author/articles',
            UserRole::Admin => '/admin',
            default => '/',
        };
    }
}
