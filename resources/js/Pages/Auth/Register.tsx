import { Head, Link, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';
import FormField from '@/Components/Form/FormField';
import SubmitButton from '@/Components/Form/SubmitButton';
import type { RegisterForm } from '@/types/form';

export default function Register() {
    return (
        <AuthLayout>
            <Head title="Create Account" />

            <h1 className="font-serif-display text-xl sm:text-2xl font-bold text-ink text-center mb-6">
                Create Account
            </h1>

            <Form<RegisterForm> action="/register" method="post">
                {({ errors, processing }) => (
                    <>
                        <FormField
                            id="name"
                            label="Name"
                            type="text"
                            autoComplete="name"
                            autoFocus
                            error={errors.name}
                        />

                        <FormField
                            id="email"
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            error={errors.email}
                        />

                        <FormField
                            id="password"
                            label="Password"
                            type="password"
                            autoComplete="new-password"
                            error={errors.password}
                        />

                        <FormField
                            id="password_confirmation"
                            label="Confirm Password"
                            type="password"
                            autoComplete="new-password"
                            wrapperClassName="mb-6"
                        />

                        <SubmitButton
                            processing={processing}
                            label="Create Account"
                            processingLabel="Creating Account..."
                        />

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
