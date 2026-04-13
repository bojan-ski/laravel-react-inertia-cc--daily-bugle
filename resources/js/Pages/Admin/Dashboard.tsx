import { Head } from '@inertiajs/react';
import { FileText, Clock, CheckCircle, FilePen, User, PenTool } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatCard from '@/Components/Admin/StatCard';
import { type DashboardStats } from '@/types/admin';

interface DashboardProps {
    stats: DashboardStats;
}

export default function Dashboard({ stats }: DashboardProps) {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <div>
                {/* Page header */}
                <div className="flex items-center gap-3 mb-8">
                    <span className="flex-1 border-t border-rule" />
                    <h1 className="text-xs uppercase tracking-widest text-ink-muted">
                        Dashboard
                    </h1>
                    <span className="flex-1 border-t border-rule" />
                </div>

                {/* Articles section */}
                <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-4">
                    Articles
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        label="Total Articles"
                        value={stats.totalArticles}
                        icon={<FileText className="size-6" />}
                    />
                    <StatCard
                        label="Pending Approval"
                        value={stats.pendingApproval}
                        icon={<Clock className="size-6" />}
                        highlighted={stats.pendingApproval > 0}
                        href={stats.pendingApproval > 0 ? '/admin/articles/pending' : undefined}
                    />
                    <StatCard
                        label="Published"
                        value={stats.publishedArticles}
                        icon={<CheckCircle className="size-6" />}
                    />
                    <StatCard
                        label="Drafts"
                        value={stats.draftArticles}
                        icon={<FilePen className="size-6" />}
                    />
                </div>

                {/* Users section */}
                <h2 className="text-xs uppercase tracking-widest text-ink-muted mb-4 mt-8">
                    Users
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        label="Readers"
                        value={stats.totalReaders}
                        icon={<User className="size-6" />}
                    />
                    <StatCard
                        label="Authors"
                        value={stats.totalAuthors}
                        icon={<PenTool className="size-6" />}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
