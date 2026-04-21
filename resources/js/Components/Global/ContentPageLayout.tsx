import { type ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import PageHeader from '@/Components/Global/PageHeader';
import SectionDivider from '@/Components/Global/SectionDivider';

interface ContentPageLayoutProps {
    headTitle: string;
    label: string;
    heading: string;
    subtitle?: string;
    children: ReactNode;
}

export default function ContentPageLayout({ headTitle, label, heading, subtitle, children }: ContentPageLayoutProps) {
    return (
        <GuestLayout>
            <Head title={headTitle} />
            <section className="py-16">
                <div className="max-w-3xl mx-auto px-4">
                    <PageHeader label={label} title={heading} subtitle={subtitle} />
                    {children}
                    <SectionDivider className="mt-12" />
                </div>
            </section>
        </GuestLayout>
    );
}
