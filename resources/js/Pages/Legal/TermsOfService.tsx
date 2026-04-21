import ContentPageLayout from '@/Components/Global/ContentPageLayout';

export default function TermsOfService() {
    return (
        <ContentPageLayout
            headTitle="Terms of Service"
            label="Legal"
            heading="Terms of Service"
            subtitle="Last Updated — January 1, 1930"
        >
            <div className="font-serif-body text-ink-light text-lg leading-relaxed space-y-6">
                <p>
                    Welcome to The Daily Bugle. By accessing and using our publication,
                    you agree to be bound by the following terms and conditions. Please
                    read them carefully before proceeding.
                </p>

                <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                    Use of Content
                </h2>
                <p>
                    All articles, images, and other content published by The Daily Bugle
                    are protected by copyright. You may read and bookmark articles for
                    personal use. Reproduction, distribution, or republication of our
                    content without written permission is strictly prohibited.
                </p>

                <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                    User Accounts
                </h2>
                <p>
                    You are responsible for maintaining the confidentiality of your
                    account credentials. You agree to provide accurate information
                    during registration and to notify us immediately of any
                    unauthorized use of your account.
                </p>

                <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                    Author Responsibilities
                </h2>
                <p>
                    Authors are responsible for the accuracy and originality of their
                    submitted articles. All content is subject to editorial review and
                    approval before publication. The Daily Bugle reserves the right to
                    reject or remove content that does not meet our editorial standards.
                </p>

                <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                    Limitation of Liability
                </h2>
                <p>
                    The Daily Bugle strives for accuracy in all reporting but does not
                    guarantee that all information is complete or error-free. We shall
                    not be held liable for any damages arising from the use of our
                    publication.
                </p>

                <h2 className="font-serif-display text-2xl font-bold text-ink pt-4">
                    Changes to Terms
                </h2>
                <p>
                    We reserve the right to update these terms at any time. Continued
                    use of The Daily Bugle after changes are posted constitutes
                    acceptance of the revised terms.
                </p>
            </div>
        </ContentPageLayout>
    );
}
