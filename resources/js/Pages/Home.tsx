import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import HeroSection from '@/Components/Home/HeroSection';
import LatestHeadlines from '@/Components/Home/LatestHeadlines';
import type { Article } from '@/types/article';

interface HomeProps {
    latestArticles: Article[];
}

export default function Home({ latestArticles }: HomeProps) {
    return (
        <GuestLayout>
            <Head title="Home" />
            <HeroSection />
            <LatestHeadlines articles={latestArticles} />
        </GuestLayout>
    );
}
