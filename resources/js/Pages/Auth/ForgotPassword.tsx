import { Head, Link, Form, usePage } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';
import FormField from '@/Components/Form/FormField';
import SubmitButton from '@/Components/Form/SubmitButton';
import type { ForgotPasswordForm } from '@/types/form';
import type { SharedProps } from '@/types/shared';

export default function ForgotPassword() {
    const { flash } = usePage<SharedProps>().props;

    return (
        <AuthLayout>
            <Head title="Forgot Password" />

            <h1 className="font-serif-display text-xl sm:text-2xl font-bold text-ink text-center mb-4">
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
                        <FormField
                            id="email"
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            autoFocus
                            wrapperClassName="mb-6"
                            error={errors.email}
                        />

                        <SubmitButton
                            processing={processing}
                            label="Send Reset Link"
                            processingLabel="Sending..."
                        />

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
