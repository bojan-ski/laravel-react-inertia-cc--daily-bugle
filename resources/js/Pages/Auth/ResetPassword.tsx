import { Head, Form } from '@inertiajs/react';
import AuthLayout from '@/Layouts/AuthLayout';
import FormField from '@/Components/Form/FormField';
import SubmitButton from '@/Components/Form/SubmitButton';
import type { ResetPasswordForm } from '@/types/form';

interface ResetPasswordProps {
    token: string;
    email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    return (
        <AuthLayout>
            <Head title="Reset Password" />

            <h1 className="font-serif text-xl sm:text-2xl font-bold text-ink text-center mb-6">
                Reset Password
            </h1>

            <Form<ResetPasswordForm> action="/reset-password" method="post">
                {({ errors, processing }) => (
                    <>
                        <input type="hidden" name="token" value={token} />

                        <FormField
                            id="email"
                            label="Email Address"
                            type="email"
                            defaultValue={email}
                            readOnly
                            error={errors.email}
                        />

                        <FormField
                            id="password"
                            label="New Password"
                            type="password"
                            autoComplete="new-password"
                            autoFocus
                            error={errors.password}
                        />

                        <FormField
                            id="password_confirmation"
                            label="Confirm Password"
                            type="password"
                            autoComplete="new-password"
                            wrapperClassName="mb-6"
                            error={errors.password_confirmation}
                        />

                        <SubmitButton
                            processing={processing}
                            label="Reset Password"
                            processingLabel="Resetting..."
                        />
                    </>
                )}
            </Form>
        </AuthLayout>
    );
}
