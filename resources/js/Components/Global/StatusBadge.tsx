import type { ArticleStatus } from '@/types/article';
import type { UserStatus } from '@/types/admin';

interface StatusBadgeProps {
    status: ArticleStatus | UserStatus;
}

const statusStyles: Record<StatusBadgeProps['status'], string> = {
    draft: 'bg-cream-dark text-status-draft',
    pending: 'bg-amber-50 text-status-pending',
    approved: 'bg-green-50 text-status-approved',
    rejected: 'bg-red-50 text-status-rejected',
    active: 'bg-green-50 text-status-approved',
    suspended: 'bg-red-50 text-status-rejected',
};

const statusLabels: Record<StatusBadgeProps['status'], string> = {
    draft: 'DRAFT',
    pending: 'PENDING',
    approved: 'APPROVED',
    rejected: 'REJECTED',
    active: 'ACTIVE',
    suspended: 'SUSPENDED',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span
            className={`text-xs uppercase tracking-widest font-medium px-3 py-1 inline-block ${statusStyles[status]}`}
        >
            {statusLabels[status]}
        </span>
    );
}
