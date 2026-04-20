import { type ReactNode } from 'react';
import { Link } from '@inertiajs/react';

interface StatCardProps {
    label: string;
    value: number;
    icon: ReactNode;
    href?: string;
    highlighted?: boolean;
}

export default function StatCard({ label, value, icon, href, highlighted = false }: StatCardProps) {
    const card = (
        <div
            className={`bg-cream-light border p-4 sm:p-6 ${
                highlighted ? 'border-status-pending' : 'border-rule'
            } ${href ? 'hover:border-ink-muted cursor-pointer transition' : ''}`}
        >
            <div className="text-ink-muted mb-2">{icon}</div>
            <div className="font-serif-display text-2xl sm:text-3xl font-bold text-ink">{value}</div>
            <div className="text-xs uppercase tracking-widest text-ink-muted mt-1">{label}</div>
            {href && highlighted && (
                <div className="text-xs text-status-pending mt-2">Review &rarr;</div>
            )}
        </div>
    );

    if (href) {
        return <Link href={href}>{card}</Link>;
    }

    return card;
}
