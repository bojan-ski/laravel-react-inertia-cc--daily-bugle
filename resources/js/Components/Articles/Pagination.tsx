import { Link } from '@inertiajs/react';
import type { PaginationLink } from '@/types/pagination';

interface PaginationProps {
    links: PaginationLink[];
}

export default function Pagination({ links }: PaginationProps) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <nav className="flex justify-center items-center gap-1">
            {links.map((link, index) => {
                const label = index === 0
                    ? '\u2190 PREV'
                    : index === links.length - 1
                        ? 'NEXT \u2192'
                        : link.label;

                if (!link.url) {
                    return (
                        <span
                            key={index}
                            className="px-3 py-2 text-xs uppercase tracking-wide text-ink-muted opacity-50 cursor-default"
                            dangerouslySetInnerHTML={{ __html: label }}
                        />
                    );
                }

                return (
                    <Link
                        key={index}
                        href={link.url}
                        className={`px-3 py-2 text-xs uppercase tracking-wide transition ${
                            link.active
                                ? 'text-ink font-medium border-b-2 border-ink'
                                : 'text-ink-muted hover:text-ink'
                        }`}
                        dangerouslySetInnerHTML={{ __html: label }}
                    />
                );
            })}
        </nav>
    );
}
