import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import HeroSection from '@/Components/Home/HeroSection';
import LatestHeadlines from '@/Components/Home/LatestHeadlines';

interface Article {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    slug: string;
}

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
