import { Newspaper } from 'lucide-react';
import ContentPageLayout from '@/Components/Global/ContentPageLayout';
import SectionDivider from '@/Components/Global/SectionDivider';

export default function About() {
    return (
        <ContentPageLayout
            headTitle="About"
            label="About Us"
            heading="The Daily Bugle"
            subtitle="Est. 1930"
        >
            <div className="flex justify-center mb-10">
                <Newspaper className="size-12 text-masthead" />
            </div>

            <div className="font-serif-body text-ink-light text-lg leading-relaxed space-y-6">
                <p>
                    For nearly a century, The Daily Bugle has been a cornerstone of
                    trustworthy journalism. Founded in 1930, we set out with a simple
                    mission: to deliver honest, compelling news to our readers and keep
                    our community informed.
                </p>
                <p>
                    We believe in the power of a free press and the importance of holding
                    truth above all else. Our dedicated team of authors and editors work
                    tirelessly to bring you stories that matter — from local happenings to
                    events that shape the world around us.
                </p>
                <p>
                    Every article published in The Daily Bugle goes through a rigorous
                    editorial review process to ensure accuracy, fairness, and integrity.
                    We hold ourselves to the highest standards of journalism because our
                    readers deserve nothing less.
                </p>
            </div>

            <SectionDivider className="my-12" />

            <div className="border border-rule p-8 text-center">
                <p className="font-serif-display text-xl italic text-ink leading-relaxed">
                    &ldquo;Truth Above All&rdquo;
                </p>
                <p className="text-sm uppercase tracking-widest text-ink-muted mt-4">
                    &mdash; The Daily Bugle Motto
                </p>
            </div>
        </ContentPageLayout>
    );
}
