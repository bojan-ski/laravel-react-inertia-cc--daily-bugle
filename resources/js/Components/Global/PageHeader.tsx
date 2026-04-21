interface PageHeaderProps {
    label: string;
    title?: string;
    subtitle?: string;
    className?: string;
}

export default function PageHeader({ label, title, subtitle, className }: PageHeaderProps) {
    if (title) {
        return (
            <div className={`text-center ${className ?? 'mb-12'}`}>
                <div className="flex items-center gap-4 max-w-xs mx-auto">
                    <div className="flex-1 border-t border-rule" />
                    <span className="text-sm uppercase tracking-widest text-ink-muted">{label}</span>
                    <div className="flex-1 border-t border-rule" />
                </div>
                <h1 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink mt-4">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-sm uppercase tracking-widest text-ink-muted mt-2">{subtitle}</p>
                )}
            </div>
        );
    }

    return (
        <div className={`flex items-center gap-3 ${className ?? 'mb-8'}`}>
            <span className="flex-1 border-t border-rule" />
            <h1 className="text-xs uppercase tracking-widest text-ink-muted">{label}</h1>
            <span className="flex-1 border-t border-rule" />
        </div>
    );
}
