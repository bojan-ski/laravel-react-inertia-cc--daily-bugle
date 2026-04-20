import { Head, Form } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import type { CreateAuthorForm } from '@/types/form';

export default function Create() {
    return (
        <AdminLayout>
            <Head title="Create Author" />

            <div>
                {/* Page header */}
                <div className="flex items-center gap-3 mb-2">
                    <span className="flex-1 border-t border-rule" />
                    <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                        Create Author
                    </h1>
                    <span className="flex-1 border-t border-rule" />
                </div>

                <p className="text-sm text-ink-light font-serif-body italic text-center mb-8">
                    A random password will be generated and emailed to the author along with their login credentials.
                </p>

                <div className="max-w-lg mx-auto">
                    <Form<CreateAuthorForm> action="/admin/authors" method="post">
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
                                    />
                                    {errors.email && (
                                        <p className="text-status-rejected text-sm mt-1">{errors.email}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2.5 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
                                >
                                    {processing ? 'Creating Account...' : 'Create Author Account'}
                                </button>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </AdminLayout>
    );
}
