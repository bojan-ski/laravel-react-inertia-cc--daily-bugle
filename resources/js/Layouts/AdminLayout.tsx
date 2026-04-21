import { type ReactNode } from 'react';
import { LayoutDashboard, Clock, Users } from 'lucide-react';
import DashboardLayout from '@/Layouts/DashboardLayout';

interface AdminLayoutProps {
    children: ReactNode;
}

const navLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/articles/pending', label: 'Pending Articles', icon: Clock },
    { href: '/admin/authors', label: 'Authors', icon: Users },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
    return (
        <DashboardLayout roleLabel="Admin" navLinks={navLinks} homeHref="/admin">
            {children}
        </DashboardLayout>
    );
}
