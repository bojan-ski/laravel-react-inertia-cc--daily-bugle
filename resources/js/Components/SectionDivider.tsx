interface SectionDividerProps {
    className?: string;
}

export default function SectionDivider({ className = '' }: SectionDividerProps) {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            <div className="flex-1 border-t border-rule" />
            <span className="text-rule text-sm">&#9670;</span>
            <div className="flex-1 border-t border-rule" />
        </div>
    );
}
