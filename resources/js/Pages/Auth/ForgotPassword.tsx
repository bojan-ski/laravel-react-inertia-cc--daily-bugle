import { Head, Link, Form, usePage } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';

interface ForgotPasswordForm {
    email: string;
}

interface SharedProps {
    flash: {
        success: string | null;
        error: string | null;
    };
}

export default function ForgotPassword() {
    const { flash } = usePage<SharedProps>().props;

    return (
        <AuthLayout>
            <Head title="Forgot Password" />

            <h1 className="font-serif text-2xl font-bold text-ink text-center mb-4">
                Forgot Password
            </h1>

            <p className="text-sm text-ink-muted text-center mb-6">
                Enter your email address and we'll send you a link to reset your password.
            </p>

            {flash.success && (
                <div className="mb-4 border border-status-approved bg-cream p-3 text-sm text-status-approved">
                    {flash.success}
                </div>
            )}

            <Form<ForgotPasswordForm> action="/forgot-password" method="post">
                {({ errors, processing }) => (
                    <>
                        <div className="mb-6">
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

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-6 py-3 hover:bg-highlight transition disabled:opacity-50"
                        >
                            {processing ? 'Sending...' : 'Send Reset Link'}
                        </button>

                        <div className="mt-6 text-center">
                            <Link
                                href="/login"
                                className="text-sm text-ink-muted hover:text-ink transition"
                            >
                                Back to Sign In
                            </Link>
                        </div>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
