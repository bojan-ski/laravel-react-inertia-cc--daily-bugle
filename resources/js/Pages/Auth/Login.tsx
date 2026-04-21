import { Head, Link, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';
import FormField from '@/Components/Form/FormField';
import SubmitButton from '@/Components/Form/SubmitButton';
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
                        <FormField
                            id="email"
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            autoFocus
                            error={errors.email}
                        />

                        <FormField
                            id="password"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            wrapperClassName="mb-6"
                            error={errors.password}
                        />

                        <SubmitButton
                            processing={processing}
                            label="Sign In"
                            processingLabel="Signing In..."
                        />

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
