import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionDivider from '@/Components/SectionDivider';

export default function Home() {
    return (
        <GuestLayout>
            <Head title="Home" />

            <div className="text-center py-20 px-4">
                <h1 className="font-serif-display text-4xl font-bold text-ink">
                    Layout is working
                </h1>
                <p className="mt-4 font-serif-body text-ink-light">
                    The 1930s newspaper theme is ready.
                </p>

                <SectionDivider className="max-w-xs mx-auto mt-8" />
            </div>
        </GuestLayout>
    );
}
