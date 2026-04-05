import { Head, Link, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    return (
        <AuthLayout>
            <Head title="Create Account" />

            <h1 className="font-serif text-2xl font-bold text-ink text-center mb-6">
                Create Account
            </h1>

            <Form<RegisterForm> action="/register" method="post">
                {({ errors, processing }) => (
                    <>
                        <div className="mb-4">
                            <label htmlFor="name" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="name"
                                autoFocus
                            />
                            {errors.name && (
                                <p className="text-status-rejected text-sm mt-1">{errors.name}</p>
                            )}
                        </div>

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
                            />
                            {errors.email && (
                                <p className="text-status-rejected text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="new-password"
                            />
                            {errors.password && (
                                <p className="text-status-rejected text-sm mt-1">{errors.password}</p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label htmlFor="password_confirmation" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Confirm Password
                            </label>
                            <input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="new-password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-6 py-3 hover:bg-highlight transition disabled:opacity-50"
                        >
                            {processing ? 'Creating Account...' : 'Create Account'}
                        </button>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-ink-muted">
                                Already have an account?{' '}
                                <Link href="/login" className="text-highlight hover:text-ink transition">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
