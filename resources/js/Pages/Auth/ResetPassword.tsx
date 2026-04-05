import { Head, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';

interface ResetPasswordProps {
    token: string;
    email: string;
}

interface ResetPasswordForm {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    return (
        <AuthLayout>
            <Head title="Reset Password" />

            <h1 className="font-serif text-2xl font-bold text-ink text-center mb-6">
                Reset Password
            </h1>

            <Form<ResetPasswordForm> action="/reset-password" method="post">
                {({ errors, processing }) => (
                    <>
                        <input type="hidden" name="token" value={token} />

                        <div className="mb-4">
                            <label htmlFor="email" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                defaultValue={email}
                                readOnly
                                className="bg-cream-dark border border-rule text-ink-muted px-4 py-2.5 w-full text-sm cursor-not-allowed"
                            />
                            {errors.email && (
                                <p className="text-status-rejected text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                                New Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                className="bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none"
                                autoComplete="new-password"
                                autoFocus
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
                            {errors.password_confirmation && (
                                <p className="text-status-rejected text-sm mt-1">{errors.password_confirmation}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-6 py-3 hover:bg-highlight transition disabled:opacity-50"
                        >
                            {processing ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
