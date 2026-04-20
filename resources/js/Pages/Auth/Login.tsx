import { Head, Link, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';
import type { LoginForm } from '@/types/form';

export default function Login() {
    return (
        <AuthLayout>
            <Head title="Sign In" />

            <h1 className="font-serif-display text-xl sm:text-2xl font-bold text-ink text-center mb-6">
                Sign In
            </h1>

            <Form<LoginForm> action="/login" method="post">
                {({ errors, processing }) => (
                    <>
                        <div className="mb-4">
                            <label htmlFor="email" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="email"
                                autoFocus
                            />
                            {errors.email && (
                                <p className="text-status-rejected text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="password" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="current-password"
                            />
                            {errors.password && (
                                <p className="text-status-rejected text-sm mt-1">{errors.password}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2.5 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
                        >
                            {processing ? 'Signing In...' : 'Sign In'}
                        </button>

                        <div className="mt-6 text-center space-y-2">
                            <Link
                                href="/forgot-password"
                                className="block text-sm text-ink-muted hover:text-ink transition"
                            >
                                Forgot your password?
                            </Link>
                            <p className="text-sm text-ink-muted">
                                Don&apos;t have an account?{' '}
                                <Link href="/register" className="text-highlight hover:text-ink transition">
                                    Register
                                </Link>
                            </p>
                        </div>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
