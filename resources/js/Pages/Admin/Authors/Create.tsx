import { Head, Form } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Global/PageHeader';
import FormField from '@/Components/Form/FormField';
import SubmitButton from '@/Components/Form/SubmitButton';
import type { CreateAuthorForm } from '@/types/form';

export default function Create() {
    return (
        <AdminLayout>
            <Head title="Create Author" />

            <div>
                <PageHeader label="Create Author" className="mb-2" />

                <p className="text-sm text-ink-light font-serif-body italic text-center mb-8">
                    A random password will be generated and emailed to the author along with their login credentials.
                </p>

                <div className="max-w-lg mx-auto">
                    <Form<CreateAuthorForm> action="/admin/authors" method="post">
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
                                    wrapperClassName="mb-6"
                                    error={errors.email}
                                />

                                <SubmitButton
                                    processing={processing}
                                    label="Create Author Account"
                                    processingLabel="Creating Account..."
                                />
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AdminLayout>
    );
}
