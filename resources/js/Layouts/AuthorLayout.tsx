import { type ReactNode } from 'react';
import { FileText, PenLine } from 'lucide-react';
import DashboardLayout from '@/Layouts/DashboardLayout';

interface AuthorLayoutProps {
    children: ReactNode;
}

const navLinks = [
    { href: '/author/articles', label: 'My Articles', icon: FileText },
    { href: '/author/articles/create', label: 'Write New', icon: PenLine },
];

export default function AuthorLayout({ children }: AuthorLayoutProps) {
    return (
        <DashboardLayout roleLabel="Author" navLinks={navLinks} homeHref="/author/articles">
            {children}
        </DashboardLayout>
    );
}
