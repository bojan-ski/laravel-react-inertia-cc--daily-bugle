import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionDivider from '@/Components/Global/SectionDivider';

export default function PrivacyPolicy() {
    return (
        <GuestLayout>
            <Head title="Privacy Policy" />

            <section className="py-16">
                <div className="max-w-3xl mx-auto px-4">
                    {/* Page header */}
                    <div className="text-center mb-12">
                        <div className="flex items-center gap-4 max-w-xs mx-auto">
                            <div className="flex-1 border-t border-rule" />
                            <span className="text-sm uppercase tracking-widest text-ink-muted">
                                Legal
                            </span>
                            <div className="flex-1 border-t border-rule" />
                        </div>
                        <h1 className="font-serif-display text-3xl md:text-4xl font-bold text-ink mt-4">
                            Privacy Policy
                        </h1>
                        <p className="text-sm uppercase tracking-widest text-ink-muted mt-2">
                            Last Updated &mdash; January 1, 1930
                        </p>
                    </div>

                    <div className="font-serif-body text-ink-light text-lg leading-relaxed space-y-6">
                        <p>
                            At The Daily Bugle, we take your privacy as seriously as we take
                            the truth. This Privacy Policy outlines how we collect, use, and
                            protect your personal information when you visit our publication.
                        </p>

                        <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                            Information We Collect
                        </h2>
                        <p>
                            When you create an account with The Daily Bugle, we collect your
                            name, email address, and password. We use this information solely
                            to provide you access to our articles and manage your bookmarks.
                        </p>

                        <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                            How We Use Your Information
                        </h2>
                        <p>
                            Your information is used to authenticate your identity, deliver
                            personalized reading experiences, and maintain your bookmarked
                            articles. We do not sell, trade, or otherwise transfer your
                            personal information to outside parties.
                        </p>

                        <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                            Cookies
                        </h2>
                        <p>
                            We use cookies to maintain your session and remember your
                            preferences. These are essential cookies required for the
                            application to function properly.
                        </p>

                        <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                            Data Security
                        </h2>
                        <p>
                            We implement industry-standard security measures to protect your
                            personal information. Your password is encrypted and never stored
                            in plain text.
                        </p>

                        <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                            Contact Us
                        </h2>
                        <p>
                            If you have any questions about this Privacy Policy, please reach
                            out to our editorial office. We are committed to resolving any
                            concerns promptly and transparently.
                        </p>
                    </div>

                    <SectionDivider className="mt-12" />
                </div>
            </section>
        </GuestLayout>
    );
}
