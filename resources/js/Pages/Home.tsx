import { Head } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import HeroSection from '@/Components/Home/HeroSection';
import LatestHeadlines from '@/Components/Home/LatestHeadlines';

const dummyArticles = [
    {
        title: 'City Council Approves Historic Preservation of Downtown District',
        excerpt:
            'In a landmark decision, the city council voted unanimously to protect the architectural heritage of our beloved downtown area, ensuring future generations can appreciate...',
        author: 'Eleanor Wright',
        date: 'March 28, 2026',
        slug: 'city-council-approves-historic-preservation',
    },
    {
        title: 'Local Factory Announces Expansion, Creating 500 New Jobs',
        excerpt:
            'Sterling Manufacturing Company revealed plans to double their production capacity, bringing prosperity and opportunity to hundreds of local families...',
        author: 'Harold Thompson',
        date: 'March 27, 2026',
        slug: 'local-factory-announces-expansion',
    },
    {
        title: 'New Public Library Opens Its Doors to the Community',
        excerpt:
            'The magnificent Carnegie Library celebrated its grand opening this week, offering thousands of volumes to eager readers and establishing itself as a cornerstone...',
        author: 'Margaret Sullivan',
        date: 'March 26, 2026',
        slug: 'new-public-library-opens',
    },
    {
        title: 'Championship Baseball Team Returns Home Victorious',
        excerpt:
            'Thousands lined Main Street to welcome our triumphant athletes home after their stunning victory in the regional championship, a testament to dedication...',
        author: 'Robert Mitchell',
        date: 'March 25, 2026',
        slug: 'championship-baseball-team-returns',
    },
    {
        title: 'Innovation in Agriculture: New Techniques Promise Abundant Harvest',
        excerpt:
            'Progressive farming methods introduced by the county agricultural society are showing remarkable results, with early reports suggesting a record-breaking...',
        author: 'William Foster',
        date: 'March 24, 2026',
        slug: 'innovation-in-agriculture',
    },
    {
        title: 'Symphony Orchestra Announces Season of Masterworks',
        excerpt:
            'Music lovers rejoice as the Metropolitan Symphony reveals an ambitious program featuring the great composers, promising an unforgettable season...',
        author: 'Catherine Davis',
        date: 'March 23, 2026',
        slug: 'symphony-orchestra-announces-season',
    },
];

export default function Home() {
    return (
        <GuestLayout>
            <Head title="Home" />
            <HeroSection />
            <LatestHeadlines articles={dummyArticles} />
        </GuestLayout>
    );
}
